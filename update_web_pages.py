import html
import re

import pandas as pd

MAIN_HEADING = "A list of game engines and OpenAlex citation counts"
AI_REVIEW = "AI review: "  # at the start of comments on papers reviewed by AI


def get_page_name(engine_name: str) -> str:
    """Returns the name of an engine's page, without characters that can't be
    used in file names or urls."""
    return re.sub(r'[\s/\\:*?"<>|#%]', "_", engine_name)


def has_papers(engine: pd.Series) -> bool:
    """Checks if any papers were found for an engine.

    Engines that haven't been searched for yet have no count.
    """
    count = engine["OpenAlex game citations"]
    return bool(pd.notna(count) and int(count) > 0)


def clean_title(title: str) -> str:
    """Removes the html tags and entities that some openalex titles contain."""
    title = html.unescape(html.unescape(title))
    return re.sub(r"</?[a-zA-Z][^>]*>", "", title)


def get_paper_link(paper: pd.Series) -> str:
    """Returns a link to the paper's DOI, or to openalex if it has none."""
    if paper["DOI"] and paper["DOI"] != "doi not found":
        return "https://doi.org/" + paper["DOI"]
    if pd.notna(paper["OpenAlex ID"]):
        return "https://openalex.org/" + paper["OpenAlex ID"]
    return "https://pubmed.ncbi.nlm.nih.gov/" + str(paper["PMID"])


def write_page(name: str, script_name: str, heading: str):
    """Writes static/name.html, which shows the table in script_name."""
    with open("src/index.html", "r") as filein:
        page = filein.read()

    page = page.replace("game_engine_table.js", html.escape(script_name))
    page = page.replace(MAIN_HEADING, html.escape(heading))
    with open("static/" + name + ".html", "w") as fileout:
        fileout.write(page)


def write_script(name: str, variable: str, data: pd.DataFrame, source: str):
    """Writes static/name.js, containing data and the script to show it."""
    with open(source, "r") as filein:
        script = filein.read()

    with open("static/" + name + ".js", "w") as fileout:
        fileout.write(f'const {variable} = {{ \n "data": ')
        fileout.write(data.to_json(None, indent=2, orient="records"))
        fileout.write("}\n")
        fileout.write(script)


def update_main_page(games_df: pd.DataFrame):
    games_main_df = games_df[
        [
            "Name",
            "OpenAlex citations",
            "OpenAlex game citations",
            "Relevancy and read papers.",
            "OpenAlex Link",
            "OpenAlex Game Link",
        ]
    ].copy()
    # not shown, tells the script which engines have their own page
    games_main_df["Page"] = [
        get_page_name(engine["Name"]) if has_papers(engine) else None
        for _, engine in games_df.iterrows()
    ]

    write_page("index", "game_engine_table.js", MAIN_HEADING)
    write_script(
        "game_engine_table", "game_engines", games_main_df, "src/script_engines.js"
    )


def update_game_engine_page(engine: pd.Series, publications: pd.DataFrame) -> int:
    if not has_papers(engine):
        return 0

    engine_name = engine["Name"]
    page_name = get_page_name(engine_name)
    # unreviewed papers without an openalex id are left over from pubmed searches
    papers_df = publications[
        publications["Game Engines - Search"].map(lambda names: engine_name in names)
        & (publications["Relevant"] != "No")
        & (
            publications["OpenAlex ID"].notna()
            | (publications["Comment"] != "Not reviewed yet")
        )
    ]

    write_page(
        page_name,
        page_name + ".js",
        f"A list of papers indexed on OpenAlex mentioning {engine_name} and game.",
    )

    papers = pd.DataFrame(
        {
            "Title": papers_df["Title"].map(clean_title),
            "Citations": papers_df["Citations"],
            "Game Engine - Actual": papers_df["Game Engine - Actual"],
            "Link": [get_paper_link(paper) for _, paper in papers_df.iterrows()],
        }
    )
    write_script(page_name, "papers", papers, "src/script_papers.js")

    return len(papers)


def update_reviewed_page(publications: pd.DataFrame) -> int:
    """Writes a page with the review results of all reviewed papers, most
    relevant first.

    :returns: the number of reviewed papers
    """
    reviewed = publications[publications["Comment"] != "Not reviewed yet"]
    reviewed = reviewed.sort_values(
        "Relevant",
        key=lambda column: column.map({"Yes": 0, "Unsure": 1, "No": 2}),
        kind="stable",
    )
    # some comments are a list of notes
    comments = [
        "; ".join(comment) if isinstance(comment, list) else comment
        for comment in reviewed["Comment"]
    ]

    papers = pd.DataFrame(
        {
            "Title": [clean_title(title) for title in reviewed["Title"]],
            "Relevant": list(reviewed["Relevant"]),
            "Game Engine": list(reviewed["Game Engine - Actual"]),
            "Use": list(reviewed["Use"]),
            "Purpose": list(reviewed["Purpose"]),
            "Comment": [comment.removeprefix(AI_REVIEW) for comment in comments],
            "Reviewed by": [
                "AI" if comment.startswith(AI_REVIEW) else "Person"
                for comment in comments
            ],
            "Link": [get_paper_link(paper) for _, paper in reviewed.iterrows()],
        }
    )
    write_page("reviewed_papers", "reviewed_papers.js", "Review results")
    write_script("reviewed_papers", "papers", papers, "src/script_papers.js")

    return len(papers)


if __name__ == "__main__":
    games_df = pd.read_json("data/game_engine.db")
    publications_df = pd.read_json("data/game_engine_papers.db")
    if "OpenAlex citations" not in games_df or "OpenAlex ID" not in publications_df:
        raise SystemExit(
            "No OpenAlex data, run update_openalex_citations.py and "
            "update_publication_lists.py first."
        )

    update_main_page(games_df)

    count = 0
    for index, engine in games_df.iterrows():
        count += update_game_engine_page(engine, publications_df)

    print("Got ", update_reviewed_page(publications_df), " reviewed papers.")
    print("Got ", count, " matches for ", len(publications_df), " publications.")

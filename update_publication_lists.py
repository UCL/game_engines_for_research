import json
import os

import pandas as pd

from game_engine_software.openalex import get_openalex_works, undo_index

PAPERS_FILE = "data/game_engine_papers.db"
# not in git, as the copyright of abstracts often belongs to the publisher
ABSTRACTS_FILE = "data/abstracts.json"
NO_DOI = "doi not found"


def get_engines_by_paper(game_engines: list[dict]) -> dict[str, list[str]]:
    """Returns the names of the engines that found each paper, keyed by
    openalex id."""
    engines_by_paper: dict[str, list[str]] = {}
    for engine in game_engines:
        for paper_id in engine.get("OpenAlex Paper IDs") or []:
            engines_by_paper.setdefault(paper_id, []).append(engine["Name"])
    return engines_by_paper


def work_to_paper(work: dict) -> dict:
    """Converts an openalex work to an unreviewed entry for our database."""
    pmid = work["ids"].get("pmid")
    return {
        "OpenAlex ID": work["id"].rsplit("/", 1)[-1],
        "PMID": pmid.rsplit("/", 1)[-1] if pmid else None,
        "DOI": (work["doi"] or NO_DOI).removeprefix("https://doi.org/"),
        "Title": work["display_name"] or "Title not found",
        "Citations": work["cited_by_count"],
        "Relevant": "Not reviewed",  # Yes, No or Unsure after review
        "Comment": "Not reviewed yet",  # Free text comment
        "Game Engines - Search": [],
        # Update these after review, see review_instructions.md
        "Game Engine - Actual": "Unknown",
        "Use": None,
        "Purpose": None,
        "Cited Relevant Papers": None,
    }


def get_paper_keys(paper: dict) -> list[tuple[str, str]]:
    """Returns the ids that a paper can be recognised by, best first."""
    keys = []
    if paper.get("OpenAlex ID"):
        keys.append(("openalex", paper["OpenAlex ID"]))
    if paper["DOI"] and paper["DOI"] != NO_DOI:
        keys.append(("doi", paper["DOI"].lower()))
    if paper["PMID"]:
        keys.append(("pmid", str(paper["PMID"])))
    return keys


def update_papers(
    papers: list[dict], works: list[dict], engines_by_paper: dict[str, list[str]]
) -> int:
    """Adds works to papers, or updates the paper if it is already there.

    Only ids, citations and the engines searched for are updated, so
    reviews are not lost.

    :returns: the number of papers added
    """
    known: dict[tuple[str, str], dict] = {}
    for paper in papers:
        paper.setdefault("OpenAlex ID", None)
        for key in get_paper_keys(paper):
            known.setdefault(key, paper)

    added = 0
    for work in works:
        new_paper = work_to_paper(work)
        keys = get_paper_keys(new_paper)
        matches = [known[key] for key in keys if key in known]
        paper = matches[0] if matches else new_paper

        if not matches:
            papers.append(paper)
            added += 1
            print("Found new " + paper["Title"])
        elif paper["OpenAlex ID"] in (None, new_paper["OpenAlex ID"]):
            paper["OpenAlex ID"] = new_paper["OpenAlex ID"]
            paper["Citations"] = new_paper["Citations"]

        for engine_name in engines_by_paper[new_paper["OpenAlex ID"]]:
            if engine_name not in paper["Game Engines - Search"]:
                paper["Game Engines - Search"].append(engine_name)

        for key in keys:
            known.setdefault(key, paper)

    return added


def load_json(filename: str, default):
    """Returns the contents of a json file, or default if there isn't one."""
    try:
        with open(filename) as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def get_abstracts(works: list[dict]) -> dict[str, str]:
    """Returns the abstracts of the works that have one, keyed by openalex
    id."""
    return {
        work["id"].rsplit("/", 1)[-1]: undo_index(work["abstract_inverted_index"])
        for work in works
        if work.get("abstract_inverted_index")
    }


if __name__ == "__main__":
    oa_key = os.environ.get("OA_API_KEY", None)
    if oa_key is None:
        print("OA_API_KEY not found, the daily limit will be lower.")

    with open("data/game_engine.db") as f:
        engines_by_paper = get_engines_by_paper(json.load(f))
    if not engines_by_paper:
        raise SystemExit("No OpenAlex papers, run update_openalex_citations.py first.")

    papers = load_json(PAPERS_FILE, [])
    abstracts = load_json(ABSTRACTS_FILE, {})

    works = get_openalex_works(list(engines_by_paper), oa_key)
    if len(works) < len(engines_by_paper):
        print(f"{len(engines_by_paper) - len(works)} papers not found on OpenAlex")

    new_abstracts = get_abstracts(works)
    abstracts.update(new_abstracts)
    with open(ABSTRACTS_FILE, "w") as f:
        json.dump(abstracts, f, indent=2, ensure_ascii=False)
    print(f"{len(new_abstracts)} of {len(works)} papers have an abstract")

    added = update_papers(papers, works, engines_by_paper)
    pd.DataFrame(papers).to_json(PAPERS_FILE, indent=2, orient="records")
    print(f"Added {added} papers, there are now {len(papers)}")

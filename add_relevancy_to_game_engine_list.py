import pandas as pd


def get_relevancy_statistics(engine_name: str, publications_df: pd.DataFrame):
    """Searches the publications data frame to determine how many papers have
    been read and how many of them are relevant.

    :param engine_name: the engine name
    :param publications_df: a dataframe of publications
    :returns: a tuple of the number of read publications and the number
        of those that are relevant, not counting any that are unsure
    """

    papers = publications_df[
        publications_df["Game Engines - Search"].apply(lambda x: engine_name in x)
    ]
    read_papers = papers[papers["Comment"] != "Not reviewed yet"]

    return len(read_papers), int((read_papers["Relevant"] == "Yes").sum())


if __name__ == "__main__":
    game_engines_df = pd.read_json("data/game_engine.db")
    publications_df = pd.read_json("data/game_engine_papers.db")

    relevancy_string = []
    for engine_name in game_engines_df["Name"]:
        read, relevant = get_relevancy_statistics(engine_name, publications_df)
        if read > 0:
            relevancy_string.append(f"{relevant / read:.0%} of {read}")
        else:
            relevancy_string.append("-")

    game_engines_df["Relevancy and read papers."] = relevancy_string
    with open("data/game_engine.db", "w", encoding="utf-8") as fileout:
        fileout.write(game_engines_df.to_json(None, indent=2, orient="records") + "\n")

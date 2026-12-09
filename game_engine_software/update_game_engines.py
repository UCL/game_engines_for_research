import pandas as pd
import json
import time
import os

from game_engine_software.common import get_url


def update_game_engine_list_from_wikipedia(
    filename: str, name_key="Name(Alternate name)"
):
    """Writes a list of game_engine dictionaries (derived from wikipedia).

    Does not overwrite any data already existing in filename
    :param: a file to read/write to
    :param: The key to find the engine name in from wikipedia query
    """

    wiki_cache_file = "data/wikipedia_cache.json"
    game_engines = _use_cache(wiki_cache_file)

    if not game_engines:
        body = get_url(
            "https://www.wikitable2json.com/api/List_of_game_engines?table=0&keyRows=1"
        )
        game_engines = body[0]
        with open("data/wikipedia_cache.json", "w") as f:
            json.dump(body, f)

    try:
        games_df = pd.read_json(filename)
    except ValueError:
        games_df = pd.DataFrame()

    for i, engine in enumerate(game_engines):
        engine_name = engine.get(name_key)
        if games_df.empty or len(games_df[games_df["Name"] == engine_name]) == 0:
            # paper not in database
            print(f"Adding {engine_name} to database")
            new_game = pd.DataFrame(
                {
                    "Name": engine_name,
                    "PubMed citations": "-",
                    "PubMed game citations": "-",
                    "Relevancy and read papers.": "-",
                    "PubMed Link": "",
                    "PubMed Game Link": "",
                    "Paper IDs": [[]],
                }
            )
            games_df = pd.concat([games_df, new_game])

    games_df.to_json(filename, indent=2, orient="records")

    return


def _use_cache(cache_filename: str, max_age=24 * 3600):
    """Returns a dictionary of game engines from cache_filename if
    cache_filename is less than max_age seconds old.

    Otherwise returns an empty dictionary
    """
    try:
        cache_time = os.stat(cache_filename).st_mtime
        cache_age = time.time() - cache_time
    except FileNotFoundError:
        cache_age = float("inf")

    if cache_age < max_age:
        print(f"{cache_filename} less than {max_age} seconds old, re-using.")
        with open(cache_filename) as f:
            game_engines = json.load(f)[0]
    else:
        game_engines = dict()

    return game_engines


def update_game_engine_list_from_ged(filename: str, name_key="Name(Alternate name)"):
    """Writes a list of game_engine dictionaries (derived from the game engine
    data base (ged)).

    Does not overwrite any data already existing in filename
    :param: a file to read/write to
    :param: The key to find the engine name in from ged query
    """

    ged_cache_file = "data/ged_cache.json"
    game_engines = _use_cache(ged_cache_file)

    if not game_engines:
        body = get_url(
            "https://www.wikitable2json.com/api/List_of_game_engines?table=0&keyRows=1"
        )
        game_engines = body[0]
        with open("data/wikipedia_cache.json", "w") as f:
            json.dump(body, f)

    try:
        games_df = pd.read_json(filename)
    except ValueError:
        games_df = pd.DataFrame()

    for i, engine in enumerate(game_engines):
        engine_name = engine.get(name_key)
        if games_df.empty or len(games_df[games_df["Name"] == engine_name]) == 0:
            # paper not in database
            print(f"Adding {engine_name} to database")
            new_game = pd.DataFrame(
                {
                    "Name": engine_name,
                    "PubMed citations": "-",
                    "PubMed game citations": "-",
                    "Relevancy and read papers.": "-",
                    "PubMed Link": "",
                    "PubMed Game Link": "",
                    "Paper IDs": [[]],
                }
            )
            games_df = pd.concat([games_df, new_game])

    games_df.to_json(filename, indent=2, orient="records")

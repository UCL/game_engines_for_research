import pandas as pd
import time
import os

from game_engine_software.openalex import get_openalex_citations_and_url


if __name__ == "__main__":
    games_df = pd.read_json("data/game_engine.db")

    max_citations = 100
    api_throttle_time = float(
        os.environ.get("OPENALEX_API_THROTTLE", 0.0)
    )  # may not need to limit openalex
    oa_key = os.environ.get("OA_API_KEY", None)
    if oa_key is None:
        print("OA_API_KEY not found, the daily limit will be about 100 searches.")

    for column in [
        "OpenAlex citations",
        "OpenAlex game citations",
        "OpenAlex Link",
        "OpenAlex Game Link",
        "OpenAlex Paper IDs",
    ]:
        if column not in games_df:
            games_df[column] = None
        games_df[column] = games_df[column].astype(object)

    for position, (index, engine_name) in enumerate(games_df["Name"].items(), 1):
        print(f"processing {engine_name} : {position}/{len(games_df)}")

        url, count, _ = get_openalex_citations_and_url(
            engine_name, False, max_citations, oa_key=oa_key
        )
        time.sleep(api_throttle_time)

        # no need to search again if there is nothing to narrow down
        game_url, game_count, paper_ids = get_openalex_citations_and_url(
            engine_name, count == 0, max_citations, "game", oa_key=oa_key
        )
        time.sleep(api_throttle_time)

        if game_count > len(paper_ids):
            print(
                f"Found {game_count} papers for {engine_name}, "
                f"only collected first {len(paper_ids)}"
            )

        games_df.at[index, "OpenAlex citations"] = count
        games_df.at[index, "OpenAlex game citations"] = game_count
        games_df.at[index, "OpenAlex Link"] = url
        games_df.at[index, "OpenAlex Game Link"] = game_url
        # pandas allows lists in object columns, but its type stubs do not
        games_df.at[index, "OpenAlex Paper IDs"] = paper_ids  # type: ignore[assignment]

        # save as we go, so that nothing is lost if we hit the daily limit
        games_df.to_json("data/game_engine.db", indent=2, orient="records")

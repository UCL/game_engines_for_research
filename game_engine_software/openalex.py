import re
import time
from urllib.parse import urlencode

import requests

from game_engine_software.common import get_url

API_URL = "https://api.openalex.org/works"
HUMAN_URL = "https://openalex.org/works"
MAX_PER_PAGE = 100


def _engine_search_term(engine_name: str) -> str:
    """Converts an engine name to an openalex search term.

    Footnote markers and anything in brackets are dropped. Names that
    list alternatives, like "MonoGame / XNA", match any one of them.
    """
    name = re.sub(r"\[\d+\]|\(.*?\)", " ", engine_name)
    alternatives = []
    for part in re.split(r",|\s/\s", name):
        # commas, pipes, quotes etc have special meanings in openalex filters
        words = re.sub(r"[^\w\s&'’.+#/-]", " ", part).split()
        if words:
            alternatives.append('"' + " ".join(words) + '"')

    if not alternatives:
        raise ValueError(f"Nothing to search for in engine name {engine_name!r}")
    if len(alternatives) == 1:
        return alternatives[0]
    return "(" + " OR ".join(alternatives) + ")"


def _get_works(params: dict, oa_key: str | None, max_attempts: int = 4) -> dict:
    """Queries openalex works, pausing and retrying if requests are too fast,
    the connection drops or the server has a temporary problem.

    :raises IOError: if the query fails, including when the daily budget
        has been used.
    """
    # the key goes in a header so that it can't appear in urls or error messages
    headers = {"Authorization": f"Bearer {oa_key}"} if oa_key else {}

    for attempt in range(1, max_attempts + 1):
        try:
            response = get_url(API_URL, params=params, headers=headers)
        except (
            requests.ConnectionError,
            requests.Timeout,
            requests.exceptions.ChunkedEncodingError,  # dropped part way through
        ) as error:
            if attempt == max_attempts:
                raise
            print(f"Lost connection to OpenAlex, trying again: {error}")
            time.sleep(attempt)
            continue

        if response.ok:
            return response.json()

        too_fast = (
            response.status_code == 429 and "requests_per_second" in response.text
        )
        if attempt == max_attempts or not (too_fast or response.status_code >= 500):
            break
        time.sleep(attempt)

    raise IOError(
        f"OpenAlex returned status {response.status_code}: {response.text[:300]}"
    )


def get_openalex_citations_and_url(
    engine_name: str,
    skip_search: bool,
    max_citations: int,
    second_term: str = "",
    oa_key: str | None = None,
) -> tuple[str, int, list[str]]:
    """Searches the titles and abstracts of works in openalex for engine_name.

    Matches exact words, so phaser does not match phase.

    :param engine_name: the search term to use
    :param skip_search: we can skip the search and just return the url
    :param max_citations: the most paper ids to return, up to 100
    :param second_term: works must also contain this term
    :param oa_key: openalex api key
    :returns: a url to view the results, the number of matching works
        and the openalex ids of the most relevant ones
    :raises IOError: if the query fails
    """
    search_term = _engine_search_term(engine_name)
    if second_term:
        search_term += f' AND "{second_term}"'

    query = {"filter": "title_and_abstract.search.exact:" + search_term}
    human_url = HUMAN_URL + "?" + urlencode(query)

    if skip_search:
        return human_url, 0, []

    per_page = max(1, min(max_citations, MAX_PER_PAGE))
    body = _get_works({**query, "select": "id", "per_page": per_page}, oa_key)

    if body["meta"].get("timed_out"):
        print(f"OpenAlex timed out on {engine_name}, count may be too low")

    paper_ids = [work["id"].rsplit("/", 1)[-1] for work in body["results"]]
    return human_url, body["meta"]["count"], paper_ids[:max_citations]


def undo_index(inverted_index: dict[str, list[int]]) -> str:
    """Converts an openalex inverted index, which lists the positions of each
    word, back to text.

    From https://stackoverflow.com/questions/72093757
    """
    words = [
        (position, word)
        for word, positions in inverted_index.items()
        for position in positions
    ]
    return " ".join(word for _, word in sorted(words))


def get_openalex_works(paper_ids: list[str], oa_key: str | None = None) -> list[dict]:
    """Gets the details of works from their openalex ids.

    :param paper_ids: openalex ids, like W2057644126
    :param oa_key: openalex api key
    :returns: a list of works, without any that openalex no longer has
    :raises IOError: if a query fails
    """
    works = []
    for start in range(0, len(paper_ids), MAX_PER_PAGE):
        batch = paper_ids[start : start + MAX_PER_PAGE]
        params = {
            "filter": "ids.openalex:" + "|".join(batch),
            "select": "id,doi,ids,display_name,cited_by_count,abstract_inverted_index",
            "per_page": MAX_PER_PAGE,
        }
        works.extend(_get_works(params, oa_key)["results"])
        print(f"Fetched {start + len(batch)}/{len(paper_ids)} papers")

    return works

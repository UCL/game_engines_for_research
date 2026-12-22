import requests
import os


def get_url_as_json(url: str):
    """A wrapper for getting urls as json."""
    return get_url(url).json()


def get_url(url: str, params: dict | None = None, headers: dict | None = None):
    """A wrapper for getting urls.

    :param params: query parameters, which will be url encoded
    :param headers: headers to send as well as the user agent and email
    """
    user_agent = os.environ.get("GES_USER_AGENT", default="no one")
    user_email = os.environ.get("GES_EMAIL", default="noone@nowhere.com")
    all_headers = {"User-Agent": user_agent, "From": user_email, **(headers or {})}
    payload = requests.get(url, params=params, headers=all_headers, timeout=60)
    return payload

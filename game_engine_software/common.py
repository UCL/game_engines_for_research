import requests
import os


def get_url_as_json(url: str):
    """A wrapper for getting urls as json."""
    return get_url(url).json()


def get_url(url: str):
    """A wrapper for getting urls."""
    user_agent = os.environ.get("GES_USER_AGENT", default="no one")
    user_email = os.environ.get("GES_EMAIL", default="noone@nowhere.com")
    headers = {"User-Agent": user_agent, "From": user_email}
    payload = requests.get(url, headers=headers)
    return payload

import re
import unicodedata

# Alternative names for engines, as {alternative name: name in our database}.
# Differences in case, accents, spaces, punctuation and wikipedia footnote
# markers are ignored when matching, so don't need an entry here.
ENGINE_ALIASES = {
    "A-Frame": "A-Frame (VR)",
    "Anvil (Scimitar) (AnvilNext)": "Anvil",
    "App Game Kit Studio": "AppGameKit",
    "Cocos2D-X": "Cocos2d, Cocos2d-x, Cocos2d-html5",
    "Felgo": "V-Play Game Engine",
    "GameMaker Studio": "GameMaker",
    "GoldSrcHalf-Life engine": "GoldSrc",
    "id Tech 0Wolfenstein 3D engine": "Wolfenstein 3D engine",
    "id Tech 1Doom engine": "Doom engine",
    "id Tech 2Quake engine": "Quake engine",
    "id Tech 2.5Quake II engine": "id Tech 2Quake II engine",
    "id Tech 7Motor": "id Tech 7",
    "Irrlicht Engine": "Irrlicht",
    "Love2D": "LÖVE",
    "MonoGame": "MonoGame / XNA",
    "OGRE3D": "OGRE",
    "Roblox Studio": "Roblox",
    "Source Engine": "Source",
    "Turbulenz Engine": "Turbulenz",
}


def _normalise(name: str) -> str:
    """Reduces a name to lower case letters and digits, without accents or
    footnote markers such as [19]."""
    name = re.sub(r"\[\d+\]", "", name)
    name = unicodedata.normalize("NFKD", name).casefold()
    return "".join(char for char in name if char.isalnum())


_NORMALISED_ALIASES = {
    _normalise(alias): _normalise(name) for alias, name in ENGINE_ALIASES.items()
}


def engine_key(name: str) -> str:
    """Returns a key that is the same for all known names of an engine."""
    key = _normalise(name)
    return _NORMALISED_ALIASES.get(key, key)

"""Loads the Penn Clubs snapshot and maps it into the shape the app uses."""
import json
import re
from pathlib import Path

from .groups import assign_group

DATA_FILE = Path(__file__).resolve().parent.parent / "reference" / "pennclubs.json"

PALETTE = ["#990000", "#011F5B", "#ff5c8a", "#0a7d4f", "#5b2bbf", "#2f6fd6", "#c98a00", "#d4572a", "#13424e", "#7a4a22"]
SMALL_WORDS = {"of", "the", "at", "for", "and", "in", "a", "an", "to", "on"}


def _initials(name):
    words = re.split(r"[\s|@&/-]+", re.sub(r"\(.*?\)", " ", name))
    words = [w for w in words if w and re.match(r"[A-Za-z0-9]", w) and w.lower() not in SMALL_WORDS]
    return "".join(w[0].upper() for w in words[:2]) or "?"


def _color(club_id):
    h = 0
    for ch in club_id:
        h = (h * 31 + ord(ch)) & 0xFFFFFFFF
    return PALETTE[h % len(PALETTE)]


def _load():
    raw = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    clubs = []
    for c in raw:
        club = {
            "id": c["id"],
            "name": c["name"],
            "description": c["subtitle"] or "",
            "tags": c["tags"],
            "membership": c["membership"],
            "applicationRequired": c["applicationRequired"],
            "recruitingCycle": c["recruitingCycle"],
            "size": c["size"],
            "sizeLabel": c["size"].replace("-", "–", 1) + " members",
            "acceptingMembers": c["acceptingMembers"],
            "isWharton": c["isWharton"],
            "founded": c["founded"],
            "favoriteCount": c["favoriteCount"],
            "imageUrl": c["imageUrl"],
            "url": c["url"],
            "initials": _initials(c["name"]),
            "color": _color(c["id"]),
        }
        club["group"] = assign_group(club)
        clubs.append(club)

    # Popularity percentile (0 = least bookmarked, 1 = most) on Penn Clubs.
    by_favorites = sorted(clubs, key=lambda c: c["favoriteCount"])
    for i, club in enumerate(by_favorites):
        club["popularity"] = i / (len(by_favorites) - 1)
    return clubs


CLUBS = _load()
CLUBS_BY_ID = {c["id"]: c for c in CLUBS}

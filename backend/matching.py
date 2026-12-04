"""Matching score. Each quiz answer earns points, and the total is
scaled to a 41-99% match."""
from .groups import GROUP_TAG_MAP

VIBE_TAGS = {
    "social": ["Social", "Recreation", "Club Sports", "Outdoors", "Food", "Travel", "Greek Life", "Special Interest", "Comedy"],
    "career": ["Pre-professional", "Business", "Consulting", "Entrepreneurship", "Law", "Medicine", "Technology", "Programming", "Engineering", "Advising"],
    "creative": ["Arts", "Performing Arts", "Music", "Dance", "Design", "Media", "Writing", "Publication", "Journalism", "Theatre", "A Cappella"],
    "service": ["Community Service", "Charity", "Youth", "Mentorship", "Civic engagement", "Advocacy", "Peer Education", "Environmental"],
    "culture": ["Cultural", "Religious/Spiritual", "LGBTQ+", "First Generation Low Income (FGLI)", "Global affairs"],
}

SIZE_BUCKET = {"1-20": 0, "21-50": 1, "51-100": 1, "101+": 2}
WANT_BUCKET = {"small": 0, "mid": 1, "big": 2}

ALLOWED_MEMBERSHIP = {
    "open": ["Open Membership"],
    "apply": ["Open Membership", "Application Required"],
}

SCHOOL_FIT = {
    "wharton": lambda c: c["isWharton"] or c["group"] in ("wharton", "consulting"),
    "engineering": lambda c: c["group"] == "tech",
    "nursing": lambda c: c["group"] == "health",
}

# Points per question; MAX is the best possible total.
POINTS = {"interests": 35, "vibe": 25, "size": 15, "apply": 15, "timing": 10, "school": 10, "popularity": 10}
MAX = sum(POINTS.values())


def _interest_points(club, interests):
    if club["group"] in interests:
        return POINTS["interests"]
    # Partial credit when the club's tags overlap a chosen group.
    overlaps = any(t in GROUP_TAG_MAP.get(g, []) for g in interests for t in club["tags"])
    return 18 if overlaps else 0


def _vibe_points(club, vibe):
    hits = {v: sum(1 for t in club["tags"] if t in tags) for v, tags in VIBE_TAGS.items()}
    best = max(hits.values())
    if best > 0 and hits[vibe] == best:
        return POINTS["vibe"]
    if hits[vibe] > 0:
        return 18
    return 5


def _size_points(club, size):
    diff = abs(SIZE_BUCKET[club["size"]] - WANT_BUCKET[size])
    return [POINTS["size"], 8, 2][diff]


def _apply_points(club, apply):
    allowed = ALLOWED_MEMBERSHIP.get(apply)
    return POINTS["apply"] if allowed is None or club["membership"] in allowed else 0


def _timing_points(club, timing):
    cycle = club["recruitingCycle"]
    if timing == "any":
        return POINTS["timing"]
    if timing == "now":
        return POINTS["timing"] if club["acceptingMembers"] or cycle == "Open" else 3
    if cycle == "Unknown":
        return 5
    season = "Spring" if timing == "spring" else "Fall"
    return POINTS["timing"] if cycle in (season, "Both", "Open") else 2


def _school_points(club, school):
    fits = SCHOOL_FIT.get(school)
    if fits is None:
        return 7  # The College: no school-specific boost.
    return POINTS["school"] if fits(club) else 4


def _popularity_points(club, popularity):
    if popularity == "popular":
        return round_half_up(POINTS["popularity"] * club["popularity"])
    if popularity == "hidden":
        return round_half_up(POINTS["popularity"] * (1 - club["popularity"]))
    return 5


def round_half_up(x):
    # Python's round() rounds halves to even; match JavaScript's Math.round.
    return int(x + 0.5)


def score_club(club, answers):
    raw = (
        _interest_points(club, answers["interests"])
        + _vibe_points(club, answers["vibe"])
        + _size_points(club, answers["size"])
        + _apply_points(club, answers["apply"])
        + _timing_points(club, answers["timing"])
        + _school_points(club, answers["school"])
        + _popularity_points(club, answers["popularity"])
    )
    return round_half_up(41 + 58 * raw / MAX)


def rank_clubs(clubs, answers):
    """Clubs best match first. Ties go to clubs currently accepting
    members, then to the more popular club."""
    scored = [(score_club(c, answers), c) for c in clubs]
    scored.sort(key=lambda sc: (-sc[0], not sc[1]["acceptingMembers"], -sc[1]["favoriteCount"]))
    return [{"id": c["id"], "score": s} for s, c in scored]

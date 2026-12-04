"""Browse groups. Every club lands in exactly one group.

1. A few defining traits settle it outright (a faith tag, Greek Life,
   club sports, a Wharton club, consulting, performing arts).
2. Otherwise the club goes to the group whose tags it overlaps most.
   Identity and subject tags weigh more than generic ones like
   "Academic" or "Social", and ties go to the group listed first.
"""
import re

GROUP_IDS = [
    "cultural", "performing", "wharton", "consulting", "tech", "health", "sports",
    "law", "service", "academic", "arts", "faith", "social",
]


def _has(club, tags):
    return any(t in tags for t in club["tags"])


HARD_RULES = [
    ("faith", lambda c: _has(c, ["Religious/Spiritual"])),
    ("social", lambda c: _has(c, ["Greek Life"])),
    ("sports", lambda c: _has(c, ["Club Sports"])),
    ("wharton", lambda c: c["isWharton"] or re.search(r"wharton", c["name"], re.I) is not None),
    ("consulting", lambda c: _has(c, ["Consulting"])),
    ("performing", lambda c: _has(c, ["Performing Arts", "Dance", "A Cappella", "Theatre", "Comedy"])),
]

# Checked in this order; on a tie the earlier group wins.
GROUP_TAGS = [
    ("cultural", ["Cultural", "LGBTQ+", "First Generation Low Income (FGLI)"]),
    ("tech", ["Technology", "Programming", "Engineering"]),
    ("health", ["Medicine", "Health"]),
    ("wharton", ["Business", "Entrepreneurship"]),
    ("law", ["Law", "Politics", "Global affairs", "Student Governance", "Advocacy"]),
    ("arts", ["Arts", "Design", "Media", "Publication", "Journalism", "Writing"]),
    ("performing", ["Music"]),
    ("sports", ["Recreation", "Outdoors"]),
    ("service", ["Community Service", "Charity", "Youth", "Mentorship", "Peer Education", "Civic engagement", "Environmental"]),
    ("academic", ["Science", "Academic", "Social Science", "Instructional", "Public speaking", "Competitive"]),
    ("social", ["Social", "Food", "Travel", "Special Interest"]),
]
GROUP_TAG_MAP = dict(GROUP_TAGS)

# Tag weights; unlisted tags count 1.
WEIGHTS = {
    "Cultural": 2.5, "LGBTQ+": 2.5, "First Generation Low Income (FGLI)": 2.5,
    "Technology": 1.5, "Programming": 1.5, "Engineering": 1.5, "Medicine": 1.5,
    "Law": 1.5, "Politics": 1.5, "Community Service": 1.5, "Charity": 1.5, "Youth": 1.5,
    "Advocacy": 0.75,
    "Academic": 0.5, "Social": 0.5, "Special Interest": 0.5, "Civic engagement": 0.5,
    "Mentorship": 0.5, "Peer Education": 0.5,
}


def assign_group(club):
    for group_id, test in HARD_RULES:
        if test(club):
            return group_id

    best, best_score = "social", 0
    for group_id, tags in GROUP_TAGS:
        score = sum(WEIGHTS.get(t, 1) for t in club["tags"] if t in tags)
        if score > best_score:
            best, best_score = group_id, score
    return best

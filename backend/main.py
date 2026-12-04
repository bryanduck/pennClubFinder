"""ClubSwipe API.

Run locally from the repo root:  npm run dev:api
Interactive docs:                http://127.0.0.1:8000/api/docs
"""
from typing import List, Literal

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, field_validator

from .clubs import CLUBS, CLUBS_BY_ID
from .groups import GROUP_IDS
from .matching import rank_clubs

app = FastAPI(
    title="ClubSwipe API",
    description="Penn club data and quiz matching for ClubSwipe.",
    docs_url="/api/docs",
    openapi_url="/api/openapi.json",
)


class Answers(BaseModel):
    school: Literal["college", "wharton", "engineering", "nursing"]
    interests: List[str] = Field(min_length=1, max_length=3)
    vibe: Literal["social", "career", "creative", "service", "culture"]
    size: Literal["small", "mid", "big"]
    apply: Literal["open", "apply", "any"]
    timing: Literal["now", "spring", "fall", "any"]
    popularity: Literal["popular", "hidden", "either"]

    @field_validator("interests")
    @classmethod
    def known_groups(cls, value):
        unknown = [g for g in value if g not in GROUP_IDS]
        if unknown:
            raise ValueError(f"unknown groups: {unknown}")
        return value


class Match(BaseModel):
    id: str
    score: int


class MatchResponse(BaseModel):
    results: List[Match]


@app.get("/api/health")
def health():
    return {"ok": True, "clubs": len(CLUBS)}


@app.get("/api/clubs")
def list_clubs():
    """Every club, with its browse group and display fields."""
    return CLUBS


@app.get("/api/clubs/{club_id}")
def get_club(club_id: str):
    club = CLUBS_BY_ID.get(club_id)
    if club is None:
        raise HTTPException(status_code=404, detail="Club not found")
    return club


@app.post("/api/match", response_model=MatchResponse)
def match(answers: Answers):
    """Rank every club for a set of quiz answers, best match first."""
    return {"results": rank_clubs(CLUBS, answers.model_dump())}

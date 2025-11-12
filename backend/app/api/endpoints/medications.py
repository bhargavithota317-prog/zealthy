from fastapi import APIRouter
import json

router = APIRouter()


@router.get("/medications")
def get_medications():
    """Get list of available medications from JSON data"""
    with open("data.json", "r") as f:
        data = json.load(f)
    return {"medications": data.get("medications", [])}


@router.get("/dosages")
def get_dosages():
    """Get list of available dosages from JSON data"""
    with open("data.json", "r") as f:
        data = json.load(f)
    return {"dosages": data.get("dosages", [])}

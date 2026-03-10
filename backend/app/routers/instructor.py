from fastapi import APIRouter

router = APIRouter()

@router.get("/test")
def test_instructor():
    return {"message": "instructor router"}
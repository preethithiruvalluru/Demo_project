from fastapi import APIRouter

router = APIRouter()

@router.get("/test")
def test_student():
    return {"message": "student router"}
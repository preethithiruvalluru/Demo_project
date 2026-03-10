from fastapi import APIRouter

router = APIRouter()

@router.get("/test")
def test_ml():
    return {"message": "ml router"}
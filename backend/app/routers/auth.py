from fastapi import APIRouter, Depends, HTTPException, status, Form
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from typing import Optional

from ..models.models import Student, Instructor
from ..utils.db import get_db
from ..utils.security import get_password_hash, verify_password, create_access_token


router = APIRouter()


# Pydantic Schemas
class UserRegisterRequest(BaseModel):
    email: str
    password: str
    full_name: str
    role: str  # "student" or "instructor"


class UserLoginRequest(BaseModel):
    username: str  # email
    password: str


class UserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    role: str

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


# Register endpoint
@router.post("/register", response_model=UserResponse)
def register(request: UserRegisterRequest, db: Session = Depends(get_db)):
    """Register a new user (student or instructor)"""
    
    # Validate email format
    if not request.email or "@" not in request.email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please enter a valid email address"
        )
    
    # Check if user already exists
    if request.role == "student":
        existing_user = db.query(Student).filter(Student.email == request.email).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Create new student
        hashed_password = get_password_hash(request.password)
        new_user = Student(
            email=request.email,
            hashed_password=hashed_password,
            full_name=request.full_name
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        
        return UserResponse(id=new_user.id, email=new_user.email, full_name=new_user.full_name, role="student")
    
    elif request.role == "instructor":
        existing_user = db.query(Instructor).filter(Instructor.email == request.email).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Create new instructor
        hashed_password = get_password_hash(request.password)
        new_user = Instructor(
            email=request.email,
            hashed_password=hashed_password,
            full_name=request.full_name
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        
        return UserResponse(id=new_user.id, email=new_user.email, full_name=new_user.full_name, role="instructor")
    
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid role. Must be 'student' or 'instructor'"
        )


# Login endpoint
@router.post("/login", response_model=Token)
def login(username: str = Form(...), password: str = Form(...), db: Session = Depends(get_db)):
    """Login user and return JWT token"""
    
    email = username  # Frontend sends username, but it's actually email
    
    # Try to find student first
    student = db.query(Student).filter(Student.email == email).first()
    if student and verify_password(password, student.hashed_password):
        access_token = create_access_token(f"student_{student.id}")
        return Token(access_token=access_token)
    
    # Try to find instructor
    instructor = db.query(Instructor).filter(Instructor.email == email).first()
    if instructor and verify_password(password, instructor.hashed_password):
        access_token = create_access_token(f"instructor_{instructor.id}")
        return Token(access_token=access_token)
    
    # User not found or password incorrect
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid email or password"
    )


@router.get("/test")
def test_auth():
    return {"message": "auth router"}
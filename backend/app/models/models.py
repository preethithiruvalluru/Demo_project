from datetime import datetime
from enum import Enum

from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    Float,
    ForeignKey,
    Enum as SqlEnum,
)
from sqlalchemy.orm import relationship

from ..utils.db import Base


class UserRole(str, Enum):
    STUDENT = "student"
    INSTRUCTOR = "instructor"


class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    attempts = relationship("Attempt", back_populates="student")
    drift_reports = relationship("DriftReport", back_populates="student")


class Instructor(Base):
    __tablename__ = "instructors"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True)
    topic = Column(String(255), index=True, nullable=False)
    text = Column(String(1024), nullable=False)
    difficulty = Column(String(50), nullable=True)

    attempts = relationship("Attempt", back_populates="question")


class Attempt(Base):
    __tablename__ = "attempts"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), index=True)
    question_id = Column(Integer, ForeignKey("questions.id"), index=True)
    topic = Column(String(255), index=True, nullable=False)
    correct = Column(Boolean, default=False)
    time_taken = Column(Float, nullable=False)
    retry_count = Column(Integer, default=0)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)

    student = relationship("Student", back_populates="attempts")
    question = relationship("Question", back_populates="attempts")


class DriftLevel(str, Enum):
    NORMAL = "normal"
    WARNING = "warning"
    HIGH_RISK = "high_risk"


class DriftReport(Base):
    __tablename__ = "drift_reports"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), index=True)
    drift_score = Column(Float, nullable=False)
    accuracy_drop = Column(Float, nullable=False)
    time_change = Column(Float, nullable=False)
    retry_increase = Column(Float, nullable=False)
    anomaly_score = Column(Float, nullable=False)
    drift_level = Column(SqlEnum(DriftLevel), nullable=False)
    behavior_label = Column(String(100), nullable=True)
    insight = Column(String(1024), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    student = relationship("Student", back_populates="drift_reports")


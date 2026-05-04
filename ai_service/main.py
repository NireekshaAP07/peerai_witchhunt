from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import spacy
import nltk
from nltk.corpus import stopwords

# Initialize FastAPI
app = FastAPI(title="PeerMatch AI Engine")

# Load models
try:
    nlp = spacy.load("en_core_web_sm")
except:
    import os
    os.system("python -m spacy download en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")

# Models for request/response
class StudentPerformance(BaseModel):
    studentId: str
    subjectScores: Dict[str, float]
    engagementScore: float
    activityLevel: float

class ClusterRequest(BaseModel):
    students: List[StudentPerformance]

class MatchRequest(BaseModel):
    subject: str
    mentors: List[Dict[str, Any]]
    mentees: List[Dict[str, Any]]

class QuizAnalysisRequest(BaseModel):
    text: str
    correctAnswers: List[str]

@app.get("/")
def read_root():
    return {"status": "AI Engine is running"}

@app.post("/cluster")
def cluster_students(data: ClusterRequest):
    if len(data.students) < 2:
        return {"clusters": {s.studentId: 0 for s in data.students}}
    
    # Prepare data for clustering
    records = []
    for s in data.students:
        avg_score = sum(s.subjectScores.values()) / len(s.subjectScores) if s.subjectScores else 0
        records.append({
            "id": s.studentId,
            "avg_score": avg_score,
            "engagement": s.engagementScore,
            "activity": s.activityLevel
        })
    
    df = pd.DataFrame(records)
    features = ["avg_score", "engagement", "activity"]
    X = df[features]
    
    # Normalize
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    # K-Means (simple 3 clusters: High, Med, Low performers)
    n_clusters = min(3, len(data.students))
    kmeans = KMeans(n_clusters=n_clusters, random_state=42, n_init=10)
    df["cluster"] = kmeans.fit_predict(X_scaled)
    
    return {"clusters": df.set_index("id")["cluster"].to_dict()}

@app.post("/match")
def recommend_matches(data: MatchRequest):
    # logic: pair mentor with highest score in subject with mentee with lowest score
    # Simple sorting-based recommendation for this prototype
    mentors = sorted(data.mentors, key=lambda x: x.get("score", 0), reverse=True)
    mentees = sorted(data.mentees, key=lambda x: x.get("score", 0))
    
    matches = []
    for i in range(min(len(mentors), len(mentees))):
        matches.append({
            "mentorId": mentors[i]["id"],
            "menteeId": mentees[i]["id"],
            "subject": data.subject,
            "reason": f"Expert in {data.subject} matched with student needing help."
        })
    
    return {"matches": matches}

@app.post("/analyze_quiz")
def analyze_quiz(data: QuizAnalysisRequest):
    # NLP logic to detect weak concepts
    doc = nlp(data.text.lower())
    
    # Extract nouns and adjectives as potential concepts
    keywords = [token.text for token in doc if token.pos_ in ["NOUN", "PROPN"] and not token.is_stop]
    
    # In a real scenario, we'd compare this against a knowledge graph or course curriculum
    # Here we just return the extracted concepts that seem relevant to the 'wrong' parts
    unique_concepts = list(set(keywords))
    
    return {
        "detected_concepts": unique_concepts,
        "suggested_review": unique_concepts[:3] if unique_concepts else ["General Review"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)

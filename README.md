# 🚀 PeerMatch AI: Intelligent Peer-to-Peer Learning

PeerMatch AI is a full-stack platform designed to revolutionize classroom collaboration using Artificial Intelligence. It matches students based on their strengths and weaknesses to foster effective peer-to-peer learning.

---

## 🌟 Key Features
- **AI Matching Engine**: Uses smart algorithms to pair "Mentors" with "Mentees".
- **Teacher Insights**: Data-driven dashboard for classroom performance tracking.
- **Smart Grouping**: Automated student grouping using K-Means clustering.
- **NLP Assessment**: Analyzes text responses to identify conceptual gaps.
- **Gamified Experience**: Earn points and badges through collaborative learning.

---

## 🛠 Tech Stack
- **Frontend**: React.js (Vite), Vanilla CSS, Lucide Icons, Framer Motion.
- **Backend**: Node.js, Express, Prisma ORM.
- **AI Service**: Python (FastAPI), Scikit-Learn, SpaCy (NLP).
- **Database**: PostgreSQL (Google Cloud SQL / Managed Postgres).
- **Deployment**: Google Cloud Run.

---

## 🚀 Beginner's Guide: How to Clone and Run

Welcome! Follow these steps to get the project running on your local machine.

### 1. Clone the Repository
Open your terminal and run:
```bash
git clone <repository-url>
cd peerai_witchhunt
```

### 2. Set Up the AI Service (Python)
The AI service handles the clustering and NLP logic.
```bash
cd ai_service
# Create a virtual environment to keep dependencies organized
python -m venv venv
# Activate the environment (Windows: venv\Scripts\activate)
source venv/bin/activate
# Install required libraries
pip install -r requirements.txt
# Download the NLP model
python -m spacy download en_core_web_sm
# Start the AI server
python main.py
```
*The AI service will run on `http://localhost:8001`*

### 3. Start the JS Services (Backend & Frontend)
You can now start both the backend and frontend with a single command from the root directory:
```bash
# Install everything first
npm run install-all
# Start both services
npm run dev
```
*Alternatively, you can run them separately:*
- **Backend**: `npm run dev:backend`
- **Frontend**: `npm run dev:frontend`

---

## 📝 Demo Credentials
Once the app is running, you can log in with these sample accounts (password: `password123`):
- **Teacher**: `teacher@school.com`
- **Student (Mentor)**: `alice@student.com`
- **Student (Mentee)**: `bob@student.com`

---

## 🤝 How to Contribute
1. **Fork** the project.
2. Create your **Feature Branch** (`git checkout -b feature/AmazingFeature`).
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`).
4. **Push** to the branch (`git push origin feature/AmazingFeature`).
5. Open a **Pull Request**.

---

## 📄 License
Distributed under the MIT License.

---
*Built with ❤️ for better education.*

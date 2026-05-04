const axios = require('axios');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8001';

const clusterStudents = async (studentsData) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/cluster`, {
      students: studentsData
    });
    return response.data.clusters;
  } catch (error) {
    console.error("AI Clustering Error:", error.message);
    return null;
  }
};

const getPeerMatches = async (subject, mentors, mentees) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/match`, {
      subject,
      mentors,
      mentees
    });
    return response.data.matches;
  } catch (error) {
    console.error("AI Matching Error:", error.message);
    return null;
  }
};

const analyzeQuizResponse = async (text, correctAnswers) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/analyze_quiz`, {
      text,
      correctAnswers
    });
    return response.data;
  } catch (error) {
    console.error("AI Quiz Analysis Error:", error.message);
    return null;
  }
};

module.exports = {
  clusterStudents,
  getPeerMatches,
  analyzeQuizResponse
};

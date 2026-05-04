const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const aiService = require('../services/ai.service');

const prisma = new PrismaClient();

// Get class-wide performance insights
router.get('/insights', async (req, res) => {
  try {
    const students = await prisma.studentProfile.findMany({
      include: { user: true, quizResponses: true }
    });
    
    // Simple stats
    const stats = students.map(s => ({
      id: s.id,
      name: s.user.name,
      avgScore: s.quizResponses.length > 0 
        ? s.quizResponses.reduce((acc, curr) => acc + curr.score, 0) / s.quizResponses.length 
        : 0,
      engagement: s.engagementScore,
      points: s.points
    }));

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Trigger AI Clustering for grouping
router.post('/cluster-students', async (req, res) => {
  try {
    const students = await prisma.studentProfile.findMany({
      include: { quizResponses: true }
    });

    const studentsData = students.map(s => {
      const subjectScores = {};
      if (s.quizResponses.length > 0) {
        s.quizResponses.forEach(r => {
          subjectScores['General'] = (subjectScores['General'] || 0) + r.score;
        });
        subjectScores['General'] /= s.quizResponses.length;
      } else {
        subjectScores['General'] = 0;
      }

      return {
        studentId: s.id,
        subjectScores: subjectScores,
        engagementScore: s.engagementScore,
        activityLevel: s.quizResponses.length * 10 // Mock activity level
      };
    });

    const clusters = await aiService.clusterStudents(studentsData);
    
    // In a real app, we'd save these clusters to the DB or return them for group creation
    res.json({ clusters });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

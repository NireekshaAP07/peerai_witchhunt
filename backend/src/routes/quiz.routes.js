const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const aiService = require('../services/ai.service');

const prisma = new PrismaClient();

// Get all quizzes
router.get('/', async (req, res) => {
  try {
    const quizzes = await prisma.quiz.findMany();
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit quiz response
router.post('/submit', async (req, res) => {
  try {
    const { studentId, quizId, score, answers, textResponse } = req.body;
    
    // AI Analysis of the text response if provided
    let analysis = null;
    if (textResponse) {
      try {
        analysis = await aiService.analyzeQuizResponse(textResponse, []);
      } catch (err) {
        console.error("AI Analysis failed, proceeding without it");
      }
    }

    const response = await prisma.quizResponse.create({
      data: {
        studentId,
        quizId,
        score,
        answers,
        conceptAnalysis: analysis
      }
    });

    // Update student points for gamification
    await prisma.studentProfile.update({
      where: { id: studentId },
      data: { 
        points: { increment: 10 },
        engagementScore: { increment: 0.1 }
      }
    });

    res.status(201).json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

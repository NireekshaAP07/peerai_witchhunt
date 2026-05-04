const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get student profile and performance
router.get('/:id', async (req, res) => {
  try {
    const student = await prisma.studentProfile.findUnique({
      where: { id: req.params.id },
      include: { 
        user: true, 
        quizResponses: { include: { quiz: true } },
        mentorMatches: { include: { mentee: { include: { user: true } } } },
        menteeMatches: { include: { mentor: { include: { user: true } } } }
      }
    });
    
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get peer matches for a student
router.get('/:id/matches', async (req, res) => {
  try {
    const matches = await prisma.peerMatch.findMany({
      where: {
        OR: [
          { mentorId: req.params.id },
          { menteeId: req.params.id }
        ]
      },
      include: {
        mentor: { include: { user: true } },
        mentee: { include: { user: true } }
      }
    });
    res.json(matches);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

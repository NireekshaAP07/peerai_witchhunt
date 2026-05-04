const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Teacher
  const hashedPassword = await bcrypt.hash('password123', 10);
  const teacher = await prisma.user.create({
    data: {
      email: 'teacher@school.com',
      password: hashedPassword,
      role: 'TEACHER',
      name: 'Dr. Sarah Wilson',
      teacherProfile: { create: {} }
    }
  });

  // Create Students
  const students = [
    { name: 'Alice Johnson', email: 'alice@student.com', points: 120, engagement: 0.85, score: 92 },
    { name: 'Bob Smith', email: 'bob@student.com', points: 45, engagement: 0.42, score: 38 },
    { name: 'Charlie Brown', email: 'charlie@student.com', points: 90, engagement: 0.75, score: 81 },
    { name: 'Diana Prince', email: 'diana@student.com', points: 30, engagement: 0.35, score: 45 },
  ];

  for (const s of students) {
    await prisma.user.create({
      data: {
        email: s.email,
        password: hashedPassword,
        role: 'STUDENT',
        name: s.name,
        studentProfile: {
          create: {
            points: s.points,
            engagementScore: s.engagement,
            // Pre-seed some matches
          }
        }
      }
    });
  }

  // Get profiles
  const studentProfiles = await prisma.studentProfile.findMany({ include: { user: true } });
  const alice = studentProfiles.find(s => s.user.name === 'Alice Johnson');
  const bob = studentProfiles.find(s => s.user.name === 'Bob Smith');

  // Create a match
  await prisma.peerMatch.create({
    data: {
      mentorId: alice.id,
      menteeId: bob.id,
      subject: 'Mathematics',
      status: 'ACCEPTED'
    }
  });

  // Create a Quiz
  await prisma.quiz.create({
    data: {
      title: 'Advanced Calculus',
      subject: 'Mathematics',
      questions: JSON.stringify([
        { q: 'Explain derivatives', options: ['A', 'B', 'C'], correct: 'A' }
      ])
    }
  });

  console.log('Seeding complete!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

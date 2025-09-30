require('dotenv').config();
const mongoose = require('../src/config/database');
const User = require('../src/models/user');
const Course = require('../src/models/course');
const Lesson = require('../src/models/lesson');
const { SubscriptionPlan } = require('../src/models/subscription');
const { Test } = require('../src/models/test');
const { Material } = require('../src/models/material');

async function run() {
  try {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Lesson.deleteMany({});
    await SubscriptionPlan.deleteMany({});
    await Test.deleteMany({});
    await Material.deleteMany({});

    const educator = await User.createUser({ role: 'educator', name: 'Dr. Sarah Kumar', email: 'sarah@example.com', password: 'securePassword123', qualification: 'PhD Physics, IIT Delhi', experience: 8, bio: '8+ years of teaching experience...' });
    const learner = await User.createUser({ role: 'learner', name: 'John Doe', email: 'john@example.com', password: 'securePassword123', targetExam: 'JEE', preferredLanguage: 'English' });

    const course = await Course.create({ title: 'Complete Physics for JEE Main + Advanced', description: 'Comprehensive course covering...', educator, target_exam: 'JEE', duration_text: '6 months', validity_days: 180, language: 'English', type: 'recorded', price: 5999, discounted_price: 3999, rating: 4.7, enrolled_students: 0, thumbnail: 'course_thumbnail_url', highlights: ['120+ video lectures','50+ live problem solving sessions','10 mock tests','Doubt clearing sessions'], subjects: ['Physics'] });

    await Lesson.create({ course, title: 'Introduction to Mechanics', description: 'Basic concepts of mechanics', video_url: 'secure_video_url', duration_seconds: 2700, order: 1, is_free: true, resources: [{ type: 'pdf', title: 'Mechanics Notes', url: 'pdf_url' }] });
    await Lesson.create({ course, title: 'Laws of Motion', video_url: 'secure_video_url2', duration_seconds: 3000, order: 2, is_free: false });

    await SubscriptionPlan.create({ name: 'Plus', price: 999, duration_days: 30, features: ['Access to all Plus courses','Live classes','Doubt clearing sessions','Test series'], tier: 'Plus' });
    await SubscriptionPlan.create({ name: 'Iconic', price: 2999, duration_days: 30, features: ['Everything in Plus','Top educator courses','Personal mentorship','Priority doubt solving'], tier: 'Iconic' });

    await Test.create({ title: 'JEE Main Mock Test - 1', type: 'mock', course, duration_minutes: 180, questions: [ { question: 'A particle moves with...', options: ['10 m/s','20 m/s','30 m/s','40 m/s'], correct_index: 1, marks: 4, negative_marks: 1, subject: 'Physics' } ], difficulty: 'moderate' });

    await Material.create({ course, title: 'Physics Formula Sheet', type: 'pdf', chapter: 'All Chapters', size_text: '2.5 MB', download_url: 'secure_download_url' });

    console.log('Seed data created.');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

run();



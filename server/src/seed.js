require('dotenv').config();
const mongoose = require('mongoose');
const Story = require('./models/Story');

const stories = [
  {
    title: 'Small Steps, Big Discoveries',
    slug: 'small-steps-big-discoveries',
    summary: 'A reminder that meaningful journeys often begin with one curious question.',
    content: `Every meaningful journey begins somewhere. Sometimes it starts with a question, a conversation, or a small decision to try something new.\n\nCuriosity helps us notice opportunities that routine can hide. By making time to explore, reflect, and learn, we turn ordinary days into opportunities for discovery.\n\nThe goal is not to move quickly. The goal is to keep moving with intention, one thoughtful step at a time.`,
    coverImage: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=85',
    authorName: 'Mira Shah',
    publishedAt: new Date('2026-01-18')
  },
  {
    title: 'The Art of Listening',
    slug: 'the-art-of-listening',
    summary: 'Good stories grow when we make room for perspectives beyond our own.',
    content: `Listening is an active choice. It asks us to pause our assumptions and give another person the space to explain what matters to them.\n\nIn teams, families, and communities, this simple habit can change the quality of our conversations. We ask better questions, understand context, and find common ground.\n\nThe next time someone shares an idea, try listening to understand before preparing your reply.`,
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=85',
    authorName: 'Dev Mehta',
    publishedAt: new Date('2026-01-12')
  },
  {
    title: 'Finding Inspiration Outdoors',
    slug: 'finding-inspiration-outdoors',
    summary: 'A change of scenery can help us see familiar challenges in a fresh way.',
    content: `A walk outside can create a little distance from the noise of a busy day. New colors, sounds, and patterns invite the mind to wander.\n\nYou do not need a distant destination. A nearby park, a quiet street, or a few minutes in the sunlight can be enough to reset your attention.\n\nTake a moment to look around. Inspiration is often closer than we expect.`,
    coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=85',
    authorName: 'Anaya Patel',
    publishedAt: new Date('2026-01-05')
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Story.deleteMany({});
    await Story.insertMany(stories);
    console.log(`Inserted ${stories.length} sample stories.`);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
seed();

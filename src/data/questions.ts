import type { AnimalId } from "./animals";

export interface QuestionOption {
  text: string;
  animal: AnimalId;
}

export interface Question {
  id: number;
  prompt: string;
  options: QuestionOption[];
}

export const LETTERS = ["A", "B", "C", "D"] as const;

export const QUESTIONS: Question[] = [
  {
    id: 1,
    prompt: "You're working on a group project, but nobody knows how to begin. What would you naturally do?",
    options: [
      { text: "Identify the main problem and quietly create a practical strategy.", animal: "fox" },
      { text: "Ask questions and understand the situation before making decisions.", animal: "owl" },
      { text: "Make sure everyone has a role and feels included.", animal: "wolf" },
      { text: "Get everyone talking and bring some energy into the group.", animal: "dolphin" },
    ],
  },
  {
    id: 2,
    prompt: "You suddenly have an entirely free afternoon. What would you most likely choose?",
    options: [
      { text: "Enjoy a familiar activity without rushing or worrying about anything.", animal: "bear" },
      { text: "Work towards a personal goal you've been postponing.", animal: "eagle" },
      { text: "Experiment with an activity you've never tried before.", animal: "otter" },
      { text: "Spend meaningful time with someone who could use your company.", animal: "deer" },
    ],
  },
  {
    id: 3,
    prompt: "Something you've been working on suddenly goes wrong. What's your natural reaction?",
    options: [
      { text: "Find an unconventional workaround using whatever is available.", animal: "fox" },
      { text: "Stay calm and solve the problem one step at a time.", animal: "bear" },
      { text: "Try an unusual solution that nobody has considered.", animal: "otter" },
      { text: "Pause and figure out exactly why things went wrong.", animal: "owl" },
    ],
  },
  {
    id: 4,
    prompt: "You're attending a gathering where you barely know anyone. What are you most likely to do?",
    options: [
      { text: "Help people connect and make sure nobody is left out.", animal: "wolf" },
      { text: "Start conversations and bring lively energy to the gathering.", animal: "dolphin" },
      { text: "Take initiative and confidently introduce yourself to people.", animal: "eagle" },
      { text: "Notice anyone looking uncomfortable and approach them gently.", animal: "deer" },
    ],
  },
  {
    id: 5,
    prompt: "You're participating in a competition. What would motivate you the most?",
    options: [
      { text: "Finding a clever strategy that gives you an unexpected advantage.", animal: "fox" },
      { text: "Working alongside others and helping everyone improve.", animal: "wolf" },
      { text: "Practising consistently and becoming better through patience.", animal: "bear" },
      { text: "Setting a challenging target and pushing yourself to achieve it.", animal: "eagle" },
    ],
  },
  {
    id: 6,
    prompt: "You get to choose a personal weekend project. Which appeals to you most?",
    options: [
      { text: "Learning something interesting and understanding how it works.", animal: "owl" },
      { text: "Organising an enjoyable activity with friends.", animal: "dolphin" },
      { text: "Creating something original by combining different ideas.", animal: "otter" },
      { text: "Doing something useful that makes another person's life easier.", animal: "deer" },
    ],
  },
  {
    id: 7,
    prompt: "Your friend shares some really exciting news with you. How do you react?",
    options: [
      { text: "Ask questions and help them think about what they should do next.", animal: "fox" },
      { text: "Celebrate enthusiastically and get everyone sharing the excitement.", animal: "dolphin" },
      { text: "Congratulate them and encourage them to aim even higher.", animal: "eagle" },
      { text: "Think of a fun, creative way to make the moment memorable.", animal: "otter" },
    ],
  },
  {
    id: 8,
    prompt: "During a group trip, an unexpected problem changes all your plans. What do you prioritise?",
    options: [
      { text: "Gather information and compare the available alternatives.", animal: "owl" },
      { text: "Keep everyone together and make decisions as a group.", animal: "wolf" },
      { text: "Handle the practical essentials calmly and create a simple plan.", animal: "bear" },
      { text: "Check that everyone is okay and nobody is being overlooked.", animal: "deer" },
    ],
  },
  {
    id: 9,
    prompt: "You're given a confusing set of instructions for an important task. What do you do?",
    options: [
      { text: "Figure out the intended result and find the most efficient workaround.", animal: "fox" },
      { text: "Carefully examine every detail and clarify anything that doesn't make sense.", animal: "owl" },
      { text: "Focus on the objective, make a decision and get started.", animal: "eagle" },
      { text: "Consider how the instructions affect everyone and explain them clearly.", animal: "deer" },
    ],
  },
  {
    id: 10,
    prompt: "Imagine you're part of a team organising a major event. Which role suits you best?",
    options: [
      { text: "The dependable person who keeps commitments and supports the team.", animal: "wolf" },
      { text: "The presenter who communicates with everyone and keeps the atmosphere lively.", animal: "dolphin" },
      { text: "The organiser who handles practical details and ensures everything gets completed.", animal: "bear" },
      { text: "The creative thinker who comes up with unusual ideas and alternatives.", animal: "otter" },
    ],
  },
  {
    id: 11,
    prompt: "Two of your close friends have a disagreement. How would you handle it?",
    options: [
      { text: "Identify the actual issue and suggest a clever compromise.", animal: "fox" },
      { text: "Protect the friendship and help everyone reach a fair agreement.", animal: "wolf" },
      { text: "Encourage an open conversation so that nothing remains unresolved.", animal: "dolphin" },
      { text: "Listen carefully and make sure everyone's feelings are understood.", animal: "deer" },
    ],
  },
  {
    id: 12,
    prompt: "You're trying to learn a completely unfamiliar skill. What's your preferred approach?",
    options: [
      { text: "Study the subject, ask questions and understand the underlying principles.", animal: "owl" },
      { text: "Practise the fundamentals patiently until they become second nature.", animal: "bear" },
      { text: "Set a challenging goal and track your progress towards mastering it.", animal: "eagle" },
      { text: "Learn by experimenting, making mistakes and discovering things yourself.", animal: "otter" },
    ],
  },
  {
    id: 13,
    prompt: "An unexpected opportunity appears. How do you approach it?",
    options: [
      { text: "Look for an advantage or possibility that others might have missed.", animal: "fox" },
      { text: "Research the details before deciding whether to commit.", animal: "owl" },
      { text: "Consider whether it fits your priorities and practical circumstances.", animal: "bear" },
      { text: "Think about how you could involve others and enjoy the experience together.", animal: "dolphin" },
    ],
  },
  {
    id: 14,
    prompt: "Which compliment would you most appreciate receiving?",
    options: [
      { text: '"People can always count on you. You never abandon your people."', animal: "wolf" },
      { text: '"You\'re incredibly driven. You know what you want and go after it."', animal: "eagle" },
      { text: '"You make ordinary things interesting. Your ideas are always refreshing."', animal: "otter" },
      { text: '"You notice things others miss, and you genuinely understand people."', animal: "deer" },
    ],
  },
  {
    id: 15,
    prompt: "You're at a large festival with lots of different activities. What are you most likely to do?",
    options: [
      { text: "Observe everything, notice interesting details and have a few meaningful conversations.", animal: "owl" },
      { text: "Stick close to your friends and make sure everyone enjoys the experience together.", animal: "wolf" },
      { text: "Join a challenging activity where you can test yourself and take initiative.", animal: "eagle" },
      { text: "Wander around, try unusual activities and follow whatever catches your curiosity.", animal: "otter" },
    ],
  },
];

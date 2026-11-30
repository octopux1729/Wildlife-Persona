export type AnimalId = "fox" | "owl" | "wolf" | "dolphin" | "bear" | "eagle" | "otter" | "deer";

export interface Animal {
  id: AnimalId;
  order: number;
  name: string;
  title: string;
  dimension: string;
  keywords: string[];
  traits: string[];
  summary: string;
  description: string;
  strengths: string[];
  quirks: string[];
  friendships: string;
  challenges: string;
  quote: string;
  accent: string;
  emoji: string;
}

export const ANIMALS: Animal[] = [
  {
    id: "fox",
    order: 1,
    name: "Fox",
    title: "The Strategist",
    dimension: "Cleverness",
    keywords: ["Clever", "Adaptable", "Resourceful"],
    traits: [
      "Thinks strategically",
      "Notices opportunities others might miss",
      "Adapts quickly to changing circumstances",
      "Prefers clever solutions over unnecessary effort",
      "Can be highly independent and resourceful",
    ],
    summary:
      "You see the board before anyone else has set up the pieces. Where others see a problem, you spot three ways around it—and you usually pick the one nobody thought of.",
    description:
      "You see the board before anyone else has set up the pieces. Where most people see a problem, you spot three possible routes around it—and you'll usually pick the one that nobody thought of. You don't like wasting energy, so you've become an expert at finding the shortcut that still gets the job done properly. Change doesn't rattle you; if anything, you find it a little exciting, because a shuffled deck is a chance to play a new hand. People come to you once the obvious solution has already failed, and you rarely disappoint. You're independent enough to go your own way, but clever enough to know when company is useful. Your superpower is making the impossible look suspiciously easy—then shrugging when someone compliments you for it.",
    strengths: [
      "Finds clever shortcuts that actually work",
      "Adapts to change faster than most",
      "Spots opportunities others walk straight past",
      "Resourceful with whatever is on hand",
      "Independent, original thinker",
    ],
    quirks: [
      "Can overthink a simple decision into a 'strategy'",
      "Gets a little too pleased with a clever plan",
      "Sometimes forgets that not everyone loves a surprise",
    ],
    friendships:
      "In friendships you're the one with the plan—the one who knows the shortcut, the cheap tickets and the best moment to leave the party. You keep a small, trusted inner circle and are fiercely loyal to it, even if you pretend you're far too cool for that.",
    challenges:
      "When things go sideways, you stay calm, scan for angles and improvise. Your first instinct is rarely to push harder; it's to find a way around.",
    quote: "Why break down the door when the window is open?",
    accent: "#c2582b",
    emoji: "🦊",
  },
  {
    id: "owl",
    order: 2,
    name: "Owl",
    title: "The Thinker",
    dimension: "Curiosity",
    keywords: ["Analytical", "Curious", "Thoughtful"],
    traits: [
      "Enjoys learning and understanding complex ideas",
      "Thinks before making important decisions",
      "Notices details",
      "Values knowledge and reasoning",
      "Often prefers thoughtful discussions over superficial interactions",
    ],
    summary:
      "You're the one who reads the manual, then the footnotes, then a related article at 1 a.m. Understanding how things really work is your idea of fun.",
    description:
      "You're the person who reads the manual—and then the comments section, and then a related article at 1 a.m. Understanding how things actually work is your idea of fun, and you have a gift for asking the question that makes everyone pause. You rarely rush big decisions. You'd rather sit with the information, turn it over, and notice the detail everyone else skimmed past. Small talk isn't your natural habitat; you come alive in conversations that go somewhere. Some might call you patient. You'd call it simply refusing to decide before you're ready. Friends rely on you for well-reasoned advice, and your notes are almost certainly better than the official ones.",
    strengths: [
      "Learns deeply, not just quickly",
      "Notices details others miss",
      "Thinks before deciding",
      "Values knowledge and clear reasoning",
      "Asks the question nobody else thought of",
    ],
    quirks: [
      "Can research a decision long after it was already obvious",
      "May accidentally turn a casual chat into a seminar",
      "Needs a moment (or several) to switch gears",
    ],
    friendships:
      "You prefer a few meaningful friendships over a crowd. You're the friend who remembers what someone said three months ago and asks how it went. In groups you often listen first, then deliver the one sentence that quietly reframes the whole discussion.",
    challenges:
      "You slow down when things get hard—which is exactly why you usually get them right. Gather facts, weigh the options, decide once.",
    quote: "I'd rather be slow and right than fast and sorry.",
    accent: "#2f5f6e",
    emoji: "🦉",
  },
  {
    id: "wolf",
    order: 3,
    name: "Wolf",
    title: "The Loyalist",
    dimension: "Loyalty",
    keywords: ["Dependable", "Protective", "Team-minded"],
    traits: [
      "Values friendships and relationships",
      "Stands by people they care about",
      "Works well in teams",
      "Takes responsibility seriously",
      "Believes in trust and cooperation",
    ],
    summary:
      "For you, people come first—and you show it by showing up. You keep the promises, remember the birthdays and stay late when the team needs you.",
    description:
      "For you, people come first—and you show it by showing up. You're the one who remembers the birthday, keeps the promise and stays late when the team needs an extra pair of hands. You believe trust is built in small, consistent moments, and you're willing to put in the work. Group situations bring out your best: you naturally notice who's carrying too much and who's been left out, and you quietly rebalance things. You take responsibility seriously—sometimes more seriously than you need to. Conflict unsettles you far less than disloyalty does. When someone you care about is in trouble, you don't ask what's in it for you; you ask where you need to be. Your pack is your strength, and you are theirs.",
    strengths: [
      "Keeps promises, big and small",
      "Works brilliantly in teams",
      "Protective of the people they care about",
      "Takes responsibility seriously",
      "Builds trust through consistency",
    ],
    quirks: [
      "Can carry the whole group's problems on one pair of shoulders",
      "Says yes to one more thing than is sensible",
      "Finds it hard to leave anyone behind—even a bad plan",
    ],
    friendships:
      "You're the friend people call at 2 a.m. Loyal to the core, you keep the group together, remember every inside joke and show up with snacks. You'd rather lose an argument than lose a friend.",
    challenges:
      "You face problems shoulder to shoulder with others. You gather the pack, make sure everyone is okay, then work through the mess together—steadily, until it's handled.",
    quote: "We go together, or we don't go.",
    accent: "#5c6b7a",
    emoji: "🐺",
  },
  {
    id: "dolphin",
    order: 4,
    name: "Dolphin",
    title: "The Social Spark",
    dimension: "Sociability",
    keywords: ["Expressive", "Energetic", "Cheerful"],
    traits: [
      "Enjoys interacting with people",
      "Brings enthusiasm into social situations",
      "Expresses thoughts and feelings openly",
      "Enjoys shared experiences",
      "Often helps make social environments lively",
    ],
    summary:
      "Walk into a room with you and the temperature goes up—in a good way. You turn quiet gatherings into stories everyone retells later.",
    description:
      "Walk into a room with you and the temperature goes up—in a good way. You're expressive, curious about people and genuinely delighted by good news, especially other people's. You have a knack for turning a quiet gathering into a story everyone retells later, and you make strangers feel like old friends within minutes. Feelings aren't something you hide; you share them freely, and that openness invites others to do the same. You love shared experiences—the trip, the team, the table full of people—more than solitary wins. Your energy is contagious, your laugh is loud, and your group chat is almost certainly the most active one your friends have. Life, as far as you're concerned, is simply better together.",
    strengths: [
      "Brings energy and warmth to any group",
      "Communicates openly and enthusiastically",
      "Makes people feel included instantly",
      "Turns ordinary moments into shared memories",
      "Lifts morale when spirits dip",
    ],
    quirks: [
      "Can struggle with silence (and with silent people)",
      "Occasionally plans the party before checking the budget",
      "May finish other people's exciting stories for them",
    ],
    friendships:
      "You collect people. Friendships are your fuel: you're the one who organises the get-together, remembers everyone's news and kindly pulls the quietest person into the conversation.",
    challenges:
      "You handle setbacks out loud. You talk it through, rally the group, find the funny side, and come out the other end with a new story and probably a new friend.",
    quote: "If it's worth doing, it's worth doing together—and loudly.",
    accent: "#2a7a9b",
    emoji: "🐬",
  },
  {
    id: "bear",
    order: 5,
    name: "Bear",
    title: "The Grounded One",
    dimension: "Steadiness",
    keywords: ["Calm", "Steady", "Reliable"],
    traits: [
      "Remains composed in difficult situations",
      "Values stability and consistency",
      "Prefers practical solutions",
      "Does not rush unnecessarily",
      "Is dependable and persistent",
    ],
    summary:
      "You're the calm in the room. While others spiral, you take a breath, ask what actually needs doing, and start doing it—one sensible step at a time.",
    description:
      "You are the calm in the room, and people feel it the moment you walk in. While others spiral, you take a breath, ask what actually needs doing, and start doing it—one sensible step at a time. You value stability, routines you can trust, and solutions that work in real life rather than on paper. You don't rush, not because you're slow, but because you've learned that most things go better when they're not hurried. Friends describe you as dependable, and they mean it: if you said you'd be there, you'll be there. You're patient with people too, which makes you the one others turn to when they need steadiness more than advice. You're persistent in a quiet way—like a river, you get where you're going without making a fuss about it.",
    strengths: [
      "Stays composed under pressure",
      "Practical, realistic problem-solver",
      "Reliable and consistent",
      "Patient with people and processes",
      "Persistent without the drama",
    ],
    quirks: [
      "Needs two coffees and a plan before any spontaneity",
      "Can be a little too comfortable with the usual routine",
      "Occasionally 'hibernates' when the calendar gets too full",
    ],
    friendships:
      "You're the steady one—the friend who shows up with soup, gives the sensible advice and never makes a big deal of it. You don't need a huge circle; you need a few people you can count on, and you're the same for them.",
    challenges:
      "You meet problems with a long exhale and a list. Essentials first, everything else later. You don't panic, because you've done hard things before and you'll do them again.",
    quote: "Slow is smooth, and smooth gets it done.",
    accent: "#7b4f2a",
    emoji: "🐻",
  },
  {
    id: "eagle",
    order: 6,
    name: "Eagle",
    title: "The Visionary",
    dimension: "Ambition",
    keywords: ["Independent", "Ambitious", "Decisive"],
    traits: [
      "Sets ambitious goals",
      "Enjoys challenges",
      "Values personal independence",
      "Makes decisions confidently",
      "Focuses on long-term achievements",
    ],
    summary:
      "You see the whole landscape while everyone else is looking at their shoes. Big goals don't intimidate you—they orient you.",
    description:
      "You tend to see the whole landscape while everyone else is looking at their shoes. Big goals don't intimidate you—they orient you. Once you've decided where you're going, you make decisions quickly and confidently, and you'd rather fly alone than circle with a flock that's going nowhere. Challenges energise you; the word 'impossible' mostly sounds like a scheduling issue. You value your independence highly and protect your time, attention and freedom to choose. People may call you intense, but they also call you when something absolutely has to happen. You think in years, not weekends, and you're willing to do the unglamorous work today for the long-term win. Your flight path might look risky from the ground—but you've done the maths.",
    strengths: [
      "Sets and pursues ambitious goals",
      "Decisive, even under pressure",
      "Comfortable working independently",
      "Thrives on challenge and competition",
      "Keeps an eye on the long-term win",
    ],
    quirks: [
      "Can mistake 'I decided' for 'we decided'",
      "Might fly past a good idea because it slowed the plan",
      "Needs the occasional reminder that rest is also a strategy",
    ],
    friendships:
      "You keep a small circle of people you respect and admire. You're not the most frequent texter, but you show up when it matters—and you push your friends to aim higher than they thought they could.",
    challenges:
      "You take the high view: define the objective, pick the route, commit. Setbacks are data, not verdicts. You adjust course mid-air and keep climbing.",
    quote: "The view is best from where few dare to fly.",
    accent: "#b4811c",
    emoji: "🦅",
  },
  {
    id: "otter",
    order: 7,
    name: "Otter",
    title: "The Free Spirit",
    dimension: "Playfulness",
    keywords: ["Creative", "Playful", "Spontaneous"],
    traits: [
      "Enjoys experimenting with new things",
      "Thinks creatively",
      "Likes spontaneity and variety",
      "Finds enjoyment in unusual experiences",
      "Is playful and imaginative",
    ],
    summary:
      "Your mind is a pond full of ideas and you're always happy to dive in. You find delight in the unusual combinations nobody else would think to put together.",
    description:
      "Your mind is a pond full of ideas, and you're always happy to dive in. You're at your happiest experimenting—mixing things, trying things, and finding delight in the unusual combinations nobody else would have thought to put together. Routine is fine in small doses; variety is your oxygen. You're playful without being careless and imaginative without losing the plot, which means your ideas are often weird in the best possible way. You say yes to new experiences faster than most people can read the invitation. People feel lighter around you because you remind them that fun and meaning aren't opposites. You might not always know where the current is taking you, but you trust it—and you usually arrive somewhere interesting.",
    strengths: [
      "Endlessly creative and original",
      "Embraces spontaneity and change",
      "Makes experimentation feel fun",
      "Brings playfulness into serious moments",
      "Open to unusual experiences",
    ],
    quirks: [
      "Starts four exciting projects and finishes… some of them",
      "May chase a butterfly (literally or metaphorically) mid-conversation",
      "Struggles with the concept of 'the usual'",
    ],
    friendships:
      "You're the friend who suggests the weird thing—and it turns out to be the best thing. You keep friendships light, fun and full of surprises, and you have a gift for making people laugh at exactly the right moment.",
    challenges:
      "You improvise. Plans are more like suggestions, so when things change you simply change with them, try something nobody considered, and somehow surface with both a solution and a story.",
    quote: "The best ideas are the ones that made you laugh first.",
    accent: "#3f8a68",
    emoji: "🦦",
  },
  {
    id: "deer",
    order: 8,
    name: "Deer",
    title: "The Empath",
    dimension: "Empathy",
    keywords: ["Gentle", "Perceptive", "Considerate"],
    traits: [
      "Understands other people's feelings",
      "Notices when someone is uncomfortable",
      "Values kindness and consideration",
      "Prefers peaceful interactions",
      "Is attentive to emotional details",
    ],
    summary:
      "You notice things—the pause before someone answers, the person at the edge of the group hoping to be seen. Kindness, for you, comes before cleverness.",
    description:
      "You notice things—the pause before someone answers, the smile that doesn't quite reach the eyes, the person at the edge of the group hoping to be seen. Understanding how others feel comes naturally to you, and you take it seriously. You value kindness over cleverness and peace over winning, and you have a talent for making people feel safe enough to be honest. In a loud world you're attentive rather than attention-seeking, and people confide in you because you actually listen. Conflict unsettles you, but you'll walk into it gently if it means protecting someone. You're not fragile—you're perceptive—and your quiet attentiveness is a kind of strength that only becomes obvious once people need it. The forest is lucky to have you in it.",
    strengths: [
      "Reads emotions with impressive accuracy",
      "Makes people feel genuinely understood",
      "Kind, considerate and gentle",
      "Notices when someone is struggling",
      "Finds calm, fair solutions",
    ],
    quirks: [
      "Absorbs the mood of the room like a sponge",
      "May worry about a comment for three days after everyone else forgot it",
      "Tends to say 'it's fine' when it's slightly not",
    ],
    friendships:
      "You're the friend who notices first. People come to you not for solutions but for the feeling of being truly heard. You keep your circle warm, loyal and low-drama, and you're the one who checks in afterwards.",
    challenges:
      "You approach problems gently but not passively. You check on the people involved, listen to every side, and look for the solution that keeps everyone's dignity intact.",
    quote: "Listening is the quietest form of courage.",
    accent: "#9b5f66",
    emoji: "🦌",
  },
];

export const ANIMALS_BY_ID: Record<AnimalId, Animal> = ANIMALS.reduce(
  (acc, a) => {
    acc[a.id] = a;
    return acc;
  },
  {} as Record<AnimalId, Animal>,
);

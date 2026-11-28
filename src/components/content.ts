// Everything the page says. The letter is Adriana's, word for word from the brief doc.

export const SUBSTACK = "https://substack.com/@withadrianacox";
export const INSTAGRAM = "https://www.instagram.com/withadrianacox/";

// Paragraphs are lists of runs: plain strings, or { b } for the lines she set in bold.
type Run = string | { b: string };

export const letter: { greeting: string; paragraphs: Run[][]; closing: string; signoff: string; name: string; role: string } = {
  greeting: "Welcome to The Joy Collective. I’m so glad you’re here.",
  paragraphs: [
    [
      "A few years ago, I found myself in a place I never imagined I would be. I was struggling with depression, anxiety and a sense of disconnection from myself. I was carrying difficult thoughts, navigating experiences I didn’t always know how to put into words, and learning firsthand how isolating it can feel when you’re struggling. My journey with mental health has been deeply personal, but it has also taught me something I believe in more than ever: ",
      { b: "we are not meant to do life alone." },
    ],
    [
      "I found strength in the people who showed up for me, in the conversations that made me feel less alone, in the professionals who helped me find my way forward, and in the moments when I allowed myself to be vulnerable enough to connect.",
    ],
    [{ b: "Those experiences changed the way I see the world and ultimately inspired me to create The Joy Collective." }],
    [
      "Through thoughtfully curated gatherings, shared experiences, community events, education and honest conversations, we create opportunities to connect with ourselves and one another.",
    ],
    [
      "The Joy Collective is a community where people feel comfortable taking off the armor, letting their guard down and showing up authentically. Where we lead with curiosity instead of judgment, vulnerability instead of perfection, and compassion instead of comparison. Where we celebrate one another, learn from one another and recognize that our differences and shared experiences are what make our community so special.",
    ],
    [
      "This is an invitation to slow down, be present, try something new, meet someone you might not otherwise have met and make room for a little more joy in your life.",
    ],
  ],
  closing: "Let’s make room for connection. Let’s make room for joy. And let’s do it together.",
  signoff: "With love,",
  name: "Adriana Cox",
  role: "Founder, The Joy Collective",
};

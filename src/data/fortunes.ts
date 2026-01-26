export interface Fortune {
  text: string;
  category: 'wisdom' | 'truth' | 'humor' | 'warning' | 'prophecy';
  author?: string;
}

export const fortunes: Fortune[] = [
  // Wisdom
  { text: "The code you don't write has no bugs.", category: 'wisdom' },
  { text: "First, solve the problem. Then, write the code.", category: 'wisdom', author: "John Johnson" },
  { text: "Simplicity is prerequisite for reliability.", category: 'wisdom', author: "Edsger Dijkstra" },
  { text: "Make it work, make it right, make it fast. In that order.", category: 'wisdom', author: "Kent Beck" },
  { text: "The best code is no code at all.", category: 'wisdom' },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", category: 'wisdom', author: "Abelson & Sussman" },
  { text: "Walking on water and developing software from a specification are easy if both are frozen.", category: 'wisdom', author: "Edward V. Berard" },
  { text: "Weeks of coding can save you hours of planning.", category: 'wisdom' },
  { text: "The function of good software is to make the complex appear simple.", category: 'wisdom', author: "Grady Booch" },
  { text: "Deleted code is debugged code.", category: 'wisdom', author: "Jeff Sickel" },
  
  // Uncomfortable Truths
  { text: "That 'temporary fix' you wrote three years ago? It's now critical infrastructure.", category: 'truth' },
  { text: "Your most elegant code will be rewritten by someone who doesn't understand it.", category: 'truth' },
  { text: "The bug is in the code you were certain was correct.", category: 'truth' },
  { text: "Legacy code is just code that works.", category: 'truth' },
  { text: "The documentation is a lie. It has always been a lie.", category: 'truth' },
  { text: "That meeting could have been a Slack message. That Slack message could have been nothing.", category: 'truth' },
  { text: "You will mass-email the wrong environment at least once in your career.", category: 'truth' },
  { text: "The only code that's truly bug-free is the code that's never been run.", category: 'truth' },
  { text: "Production is where you learn what your code actually does.", category: 'truth' },
  { text: "Technical debt accrues interest faster than you can pay it down.", category: 'truth' },
  { text: "The feature they said was 'just a quick add' never is.", category: 'truth' },
  { text: "You will forget what your own code does in six months.", category: 'truth' },
  { text: "That regex you're so proud of? Nobody else can read it. Including future you.", category: 'truth' },
  { text: "The sprint is a lie. The velocity is made up. The points don't matter.", category: 'truth' },
  { text: "Every codebase eventually becomes a distributed monolith.", category: 'truth' },
  
  // Humor
  { text: "There are only two hard things in computer science: cache invalidation, naming things, and off-by-one errors.", category: 'humor' },
  { text: "A SQL query walks into a bar, walks up to two tables and asks, 'Can I join you?'", category: 'humor' },
  { text: "!false — It's funny because it's true.", category: 'humor' },
  { text: "Why do programmers prefer dark mode? Because light attracts bugs.", category: 'humor' },
  { text: "A programmer's wife tells him: 'Go to the store and buy milk. If they have eggs, get a dozen.' He returns with 12 cartons of milk.", category: 'humor' },
  { text: "99 little bugs in the code, 99 little bugs. Take one down, patch it around... 127 little bugs in the code.", category: 'humor' },
  { text: "I would love to change the world, but they won't give me the source code.", category: 'humor' },
  { text: "To understand recursion, you must first understand recursion.", category: 'humor' },
  { text: "Home is where the WiFi connects automatically.", category: 'humor' },
  { text: "The cloud is just someone else's computer having a bad day.", category: 'humor' },
  { text: "Debugging: Being the detective in a crime movie where you are also the murderer.", category: 'humor' },
  { text: "My code works, I have no idea why.", category: 'humor' },
  { text: "My code doesn't work, I have no idea why.", category: 'humor' },
  { text: "Software is like entropy. It is difficult to grasp, weighs nothing, and obeys the second law of thermodynamics: it always increases.", category: 'humor' },
  
  // Warnings
  { text: "Never deploy on a Friday. The weekend knows when you're vulnerable.", category: 'warning' },
  { text: "The demo gods demand a sacrifice. They will find your most embarrassing bug.", category: 'warning' },
  { text: "rm -rf / waits for no confirmation.", category: 'warning' },
  { text: "That environment variable you forgot to set will cost you a weekend.", category: 'warning' },
  { text: "Beware the developer who says 'it works on my machine.'", category: 'warning' },
  { text: "Premature optimization is the root of all evil.", category: 'warning', author: "Donald Knuth" },
  { text: "Never trust user input. Never trust your own input either.", category: 'warning' },
  { text: "The database migration you're about to run cannot be undone. Double-check everything.", category: 'warning' },
  { text: "Merge conflicts multiply in your absence.", category: 'warning' },
  { text: "The one test you skipped will be the one that matters.", category: 'warning' },
  { text: "Today's 'clever hack' is tomorrow's 3 AM incident.", category: 'warning' },
  
  // Prophecies
  { text: "In your future, I see... a refactor. A large one. Begin preparing now.", category: 'prophecy' },
  { text: "An unexpected NULL approaches. Check your assumptions.", category: 'prophecy' },
  { text: "The bug you seek is not in the library. It is in your logic.", category: 'prophecy' },
  { text: "A stranger will thank you for your documentation. Write it anyway.", category: 'prophecy' },
  { text: "You will soon understand the value of proper logging.", category: 'prophecy' },
  { text: "The commit you are about to make contains a typo. Read it again.", category: 'prophecy' },
  { text: "Your tests will fail today. They are trying to tell you something.", category: 'prophecy' },
  { text: "A junior developer will ask you a question that reveals a fundamental flaw in your design.", category: 'prophecy' },
  { text: "Today is a good day to update your dependencies. Tomorrow will not be.", category: 'prophecy' },
  { text: "The solution to your problem has already been written. It is called Stack Overflow.", category: 'prophecy' },
  { text: "An API will change without warning. Your code must be resilient.", category: 'prophecy' },
  { text: "You will discover a TODO comment you wrote years ago. It will still be relevant.", category: 'prophecy' },
];

export function getRandomFortune(): Fortune {
  return fortunes[Math.floor(Math.random() * fortunes.length)];
}

export function getDailyFortune(): Fortune {
  // Deterministic fortune based on the date
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  return fortunes[seed % fortunes.length];
}

export function getFortuneByCategory(category: Fortune['category']): Fortune {
  const filtered = fortunes.filter(f => f.category === category);
  return filtered[Math.floor(Math.random() * filtered.length)];
}

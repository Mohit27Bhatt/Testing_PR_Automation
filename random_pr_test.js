function generateRandomPRTitle() {
  const prefixes = ['feat', 'fix', 'chore', 'docs', 'refactor'];
  const topics = ['automation', 'workflow', 'checks', 'review', 'testing'];

  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const topic = topics[Math.floor(Math.random() * topics.length)];

  return `${prefix}: improve ${topic}`;
}

console.log('Sample PR title:', generateRandomPRTitle());
console.log('mohit is a good boy');
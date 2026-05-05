function pickRandomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function generateRandomPRTitle() {
  const prefixes = ['feat', 'fix', 'chore', 'docs', 'refactor'];
  const topics = ['automation', 'workflow', 'checks', 'review', 'testing'];
  const actions = ['improve', 'simplify', 'stabilize', 'document', 'extend'];

  const prefix = pickRandomItem(prefixes);
  const topic = pickRandomItem(topics);
  const action = pickRandomItem(actions);

  return `${prefix}: ${action} ${topic}`;
}

function generateRandomReviewer() {
  const reviewers = ['alice', 'bob', 'charlie', 'diana', 'eve'];
  return pickRandomItem(reviewers);
}

function buildMockPRSummary() {
  const prNumber = Math.floor(Math.random() * 900) + 100;

  return {
    id: `PR-${prNumber}`,
    title: generateRandomPRTitle(),
    reviewer: generateRandomReviewer(),
    status: pickRandomItem(['open', 'in-review', 'approved']),
  };
}

const mockPR = buildMockPRSummary();

console.log('Mock PR Summary');
console.log('---------------');
console.log(`ID: ${mockPR.id}`);
console.log(`Title: ${mockPR.title}`);
console.log(`Reviewer: ${mockPR.reviewer}`);
console.log(`Status: ${mockPR.status}`);

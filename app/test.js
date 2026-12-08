// Checks the app's two safety rules. Run: node app/test.js
const test = require('node:test');
const assert = require('node:assert');
const { roadmap, target, localHost } = require('./server');

test('only a topic README.md or NOTES.md can be written', () => {
  const topic = roadmap().phases[0].topics[0].path;
  assert.ok(target(`${topic}/NOTES.md`));
  assert.ok(target(`${topic}/README.md`));
  const blocked = [
    '../NOTES.md', `${topic}/../NOTES.md`, `${topic}/code/NOTES.md`, `${topic}/QUIZ.md`, `${topic}/server.js`,
    `${topic.split('/')[0]}/README.md`, 'README.md', 'app/server.js', '/etc/passwd',
    '99-missing/01-missing/NOTES.md', '', null,
  ];
  for (const rel of blocked) assert.equal(target(rel), null, String(rel));
});

test('only requests addressed to this machine are answered', () => {
  for (const host of ['127.0.0.1:4321', 'localhost:4321', '[::1]:4321', 'localhost']) assert.ok(localHost(host), host);
  for (const host of ['evil.example', 'localhost.evil.example', '127.0.0.1.nip.io:4321', '', undefined]) assert.ok(!localHost(host), String(host));
});

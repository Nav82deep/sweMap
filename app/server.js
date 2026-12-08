// The roadmap app: serves index.html, reads every topic folder, saves ticks and notes back into them.
// Run from the repository folder: node app/server.js      Start fresh: node app/server.js --reset
// Static site for Vercel and the like: node app/server.js --build  (writes dist/)
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PORT = Number(process.env.PORT) || 4321;
const FOLDER = /^\d\d-[a-z0-9-]+$/;

const read = (...parts) => {
  try { return fs.readFileSync(path.join(ROOT, ...parts), 'utf8'); } catch { return ''; }
};
const folders = (...parts) => fs.readdirSync(path.join(ROOT, ...parts), { withFileTypes: true })
  .filter(d => d.isDirectory() && FOLDER.test(d.name)).map(d => d.name).sort();

const roadmap = () => ({
  readme: read('README.md'),
  phases: folders().map(phase => ({
    path: phase,
    readme: read(phase, 'README.md'),
    topics: folders(phase).filter(topic => fs.existsSync(path.join(ROOT, phase, topic, 'README.md'))).map(topic => ({
      path: `${phase}/${topic}`,
      readme: read(phase, topic, 'README.md'),
      notes: read(phase, topic, 'NOTES.md'),
      quiz: read(phase, topic, 'QUIZ.md'),
    })),
  })),
});

// The only files the app may write: a topic's README.md (ticks) and NOTES.md.
function target(rel) {
  const m = /^(\d\d-[a-z0-9-]+)\/(\d\d-[a-z0-9-]+)\/(README|NOTES)\.md$/.exec(rel || '');
  return m && fs.existsSync(path.join(ROOT, m[1], m[2], 'README.md')) ? path.join(ROOT, m[1], m[2], `${m[3]}.md`) : null;
}

// Answer only requests addressed to this machine, so no website can reach the app through DNS rebinding.
const localHost = host => /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host || '');

// Write to a temp file, then rename: a crash mid-save never leaves half a file.
function save(file, text) {
  fs.writeFileSync(`${file}.tmp`, text);
  fs.renameSync(`${file}.tmp`, file);
}

const notesTemplate = readme =>
  `# Notes: ${(/^# (.+)$/m.exec(readme) || [, 'Topic'])[1].trim()}\n\n## Key ideas\n\n## What I built or measured\n\n## Open questions\n`;

function serve() {
  http.createServer((req, res) => {
    const send = (code, body, type = 'application/json') => {
      res.writeHead(code, { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'no-store' });
      res.end(body);
    };
    if (!localHost(req.headers.host)) return send(403, '"Forbidden"');
    const url = new URL(req.url, 'http://localhost');
    try {
      if (req.method === 'GET' && url.pathname === '/') return send(200, fs.readFileSync(path.join(__dirname, 'index.html')), 'text/html');
      if (req.method === 'GET' && url.pathname === '/api/roadmap') return send(200, JSON.stringify(roadmap()));
      if (req.method === 'PUT' && url.pathname === '/api/file') {
        const file = target(url.searchParams.get('path'));
        if (!file) return send(400, '"Only a topic README.md or NOTES.md can be written"');
        let body = '';
        req.setEncoding('utf8');
        req.on('data', chunk => { body += chunk; if (body.length > 5e6) req.destroy(); });
        req.on('end', () => {
          try { save(file, body); send(200, '"Saved"'); } catch (e) { send(500, JSON.stringify(e.message)); }
        });
        return;
      }
      send(404, '"Not found"');
    } catch (e) {
      send(500, JSON.stringify(e.message));
    }
  })
    .on('error', e => {
      console.error(e.code === 'EADDRINUSE' ? `Port ${PORT} is busy. Pick another: PORT=4322 node app/server.js` : e.message);
      process.exit(1);
    })
    .listen(PORT, '127.0.0.1', () => console.log(`Roadmap running at http://127.0.0.1:${PORT}  (Ctrl+C to stop)`));
}

function reset() {
  const rl = require('readline').createInterface({ input: process.stdin, output: process.stdout });
  rl.question('This empties every NOTES.md and unticks every box. Type RESET to continue: ', answer => {
    rl.close();
    if (answer.trim() !== 'RESET') return console.log('Nothing changed.');
    for (const phase of roadmap().phases) for (const t of phase.topics) {
      save(path.join(ROOT, t.path, 'README.md'), t.readme.replace(/^(\s*[-*+] )\[[xX]\]/gm, '$1[ ]'));
      save(path.join(ROOT, t.path, 'NOTES.md'), notesTemplate(t.readme));
    }
    console.log('Done: every topic is back to a blank start.');
  });
}

// The online version: the page plus the plan as JSON, with every tick cleared and every note blank,
// because online each visitor's progress lives in their own browser.
function build() {
  const out = path.join(ROOT, 'dist');
  const data = roadmap();
  for (const phase of data.phases) for (const t of phase.topics) {
    t.readme = t.readme.replace(/^(\s*[-*+] )\[[xX]\]/gm, '$1[ ]');
    t.notes = notesTemplate(t.readme);
  }
  fs.mkdirSync(out, { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'index.html'), path.join(out, 'index.html'));
  fs.writeFileSync(path.join(out, 'roadmap.json'), JSON.stringify(data));
  console.log(`Built dist/: ${data.phases.length} phases, ${data.phases.reduce((n, p) => n + p.topics.length, 0)} topics.`);
}

if (require.main === module) {
  const flag = process.argv[2];
  if (flag === '--reset') reset();
  else if (flag === '--build') build();
  else serve();
}
module.exports = { roadmap, target, localHost, notesTemplate };

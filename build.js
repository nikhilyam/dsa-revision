const fs = require('fs');
const path = require('path');

const problemsDir = path.join(__dirname, 'problems');
const files = fs.readdirSync(problemsDir)
  .filter(file => file.endsWith('.js'))
  .sort();

const itemsHtml = files.map(file => {
  const rawContent = fs.readFileSync(path.join(problemsDir, file), 'utf-8');

  // Separate the top comment block (problem) from the code (solution)
  const commentMatch = rawContent.match(/\/\*([\s\S]*?)\*\//);
  const problemText = commentMatch ? commentMatch[1].trim() : 'No description provided.';
  const solutionCode = rawContent.replace(/\/\*[\s\S]*?\*\//, '').trim();

  // Extract a clean title if "Title:" is present, otherwise use the filename
  const titleMatch = problemText.match(/Title:\s*(.*)/i);
  const displayTitle = titleMatch ? titleMatch[1].trim() : file.replace('.js', '');

  // Escape HTML characters so code renders safely
  const safeProblem = problemText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const safeCode = solutionCode
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return `
    <details>
      <summary>${displayTitle} <span class="filename">(${file})</span></summary>
      <div class="content">
        <div class="label">Problem & Notes</div>
        <pre class="problem-box">${safeProblem}</pre>
        <div class="label">Solution</div>
        <pre class="code-box"><code>${safeCode}</code></pre>
      </div>
    </details>
  `;
}).join('\n');

const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DSA Revision List</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      max-width: 850px;
      margin: 2rem auto;
      padding: 0 1rem;
      background: #fafafa;
      color: #222;
      line-height: 1.5;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    h1 { margin: 0; font-size: 1.5rem; }
    .count { background: #222; color: #fff; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.85rem; }
    #search {
      width: 100%;
      padding: 0.75rem;
      margin-bottom: 1.25rem;
      border: 1px solid #ccc;
      border-radius: 6px;
      font-size: 1rem;
    }
    details {
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      margin-bottom: 0.75rem;
    }
    summary {
      padding: 0.9rem 1rem;
      font-weight: 600;
      cursor: pointer;
      list-style: none;
    }
    summary::-webkit-details-marker { display: none; }
    summary::before { content: "▶ "; font-size: 0.8rem; color: #666; }
    details[open] summary::before { content: "▼ "; }
    .filename { font-weight: 400; color: #777; font-size: 0.85rem; margin-left: 0.4rem; }
    .content { padding: 0 1rem 1rem 1rem; border-top: 1px solid #eee; }
    .label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: #666; margin: 0.8rem 0 0.3rem 0; font-weight: 700; }
    .problem-box {
      background: #f4f6f8;
      padding: 0.75rem;
      border-left: 3px solid #0066cc;
      margin: 0;
      white-space: pre-wrap;
      font-family: inherit;
      font-size: 0.95rem;
    }
    .code-box {
      background: #1e1e1e;
      color: #d4d4d4;
      padding: 1rem;
      border-radius: 6px;
      margin: 0;
      overflow-x: auto;
      font-family: "Fira Code", Consolas, monospace;
      font-size: 0.9rem;
    }
  </style>
</head>
<body>
  <header>
    <h1>My DSA Revision List</h1>
    <span class="count">${files.length} Solved</span>
  </header>

  <input type="text" id="search" placeholder="Search by problem name, keyword, or complexity...">

  <div id="problem-list">
    ${itemsHtml}
  </div>

  <script>
    const searchInput = document.getElementById('search');
    const items = document.querySelectorAll('details');

    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(term) ? '' : 'none';
      });
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'index.html'), htmlTemplate);
console.log(\`Success! Generated index.html with \${files.length} problems.\`);

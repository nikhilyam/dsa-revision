# DSA Revision List

Personal DSA revision tracker built with "**Node.js**" and "**vanilla JS—compiles**" solved "**JavaScript**" problems and "**Big-O**" complexity notes into a searchable webpage.

## How It Works
- Each solved problem is saved as a standalone `.js` file inside the `problems/` folder with a header comment containing the problem statement and Time/Space complexity notes.
- Running `node build.js` parses all solution files using Node's built-in `fs` module and generates a clean, zero-dependency `index.html` page.
- Hosted via **GitHub Pages** for quick revision anytime, anywhere.

## Project Structure
```text
dsa-revision/
├── build.js        # Node.js static site generator
├── index.html      # Auto-generated searchable webpage
└── problems/       # Solved DSA JavaScript files

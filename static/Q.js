const papers = { 
 "data": [
  {
    "Title":"Autonomous agents: Augmenting visual information with raw audio data.",
    "Citations":43,
    "Game Engine - Actual":"ViZDoom, Unity",
    "Link":"https:\/\/doi.org\/10.1371\/journal.pone.0318372"
  },
  {
    "Title":"A Self-Adaptive Serious Game to Improve Motor Learning Among Older Adults in Immersive Virtual Reality: Short-Term Longitudinal Pre-Post Study on Retention and Transfer.",
    "Citations":80,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.2196\/64004"
  },
  {
    "Title":"Q' Game - An Interactive Game Developed for Teaching Quantum Computing Basics",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/dcas69364.2026.11545119"
  },
  {
    "Title":"An empirical study of Q&A websites for game developers",
    "Citations":24,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/s10664-021-10014-4"
  },
  {
    "Title":"A Deep Q-Learning based approach applied to the Snake game",
    "Citations":22,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/med51440.2021.9480232"
  },
  {
    "Title":"Improving decision-making efficiency of image game based on deep Q-learning",
    "Citations":11,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/s00500-020-04820-z"
  },
  {
    "Title":"Flappy Bird Game Based on the Deep Q Learning Neural Network",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.54097\/hset.v34i.5448"
  },
  {
    "Title":"Improving Computer Game Bots' behavior using Q-Learning",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2107859978"
  },
  {
    "Title":"Q - Puzzle game for memorizing the recitation of Qur\u2019an surah",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2901756050"
  },
  {
    "Title":"Q-Learning with Na\u00efve Bayes Approach Towards More Engaging Game Agents",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/idap.2018.8620897"
  },
  {
    "Title":"Flappy Bird Game Based on Reinforcement Learning Q-Learning Algorithm",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.54097\/hset.v34i.5475"
  },
  {
    "Title":"Participatory Simulation Environment gumonji\/Q: A Network Game Empowered by Agents",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-642-11161-7_29"
  },
  {
    "Title":"Implementation of an Interactive NPC Based on Game Ontology and Game Community Q\/A Bulletin Board",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-540-71618-1_49"
  },
  {
    "Title":"Augmented Reality Ludo Board Game with Q-Learning on Handheld",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-319-08234-9_490-1"
  },
  {
    "Title":"Augmented Reality Ludo Board Game with Q-Learning on Handheld",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-23161-2_490"
  },
  {
    "Title":"Q+blind: A Game Adaptation for the Blind",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-032-12660-3_13"
  },
  {
    "Title":"Pembuatan Playful Game dengan Perilaku Lawan Berbasis Deep Q-Network",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/openalex.org\/W7166416566"
  },
  {
    "Title":"Q-learning Adaptive Mathematics Game for Early Numeracy Learning Evaluation",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.22219\/kinetik.v11i4.2900"
  },
  {
    "Title":"Q-Mem\u00f3ria: Um Jogo da Mem\u00f3ria Digital para o Estudo de Qu\u00edmica no Ensino M\u00e9dio",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/openalex.org\/W7239682806"
  }
]}
// The following is mostly copy and pasted (with thanks) from:
// https://medium.com/@rihab.beji099/transform-json-data-into-dynamic-html-tables-with-ease-c3ad579f6e59
// The functions to sort the table by clicking the header was added by Claude Sonnet 4.6

// Replaces the contents of a table cell with a link
function setLink(td, url, text, newTab) {
  const a = document.createElement('a');
  a.href = url;
  a.textContent = text;
  if (newTab) a.target = '_blank';
  td.replaceChildren(a);
}

// Function to generate the table
function generateTable(data) {
  if (!data || data.length === 0) return "No data available.";
  // Create the table element
  const table = document.createElement('table');

  const keys = Object.keys(data[0]);
  const visibleKeys = keys.filter(k => k !== 'Link');

  // Sort state
  let sortKey = null;
  let sortAsc = true;

  // Generate table headers
  const headerRow = document.createElement('tr');
  visibleKeys.forEach(key => {
    const th = document.createElement('th');
    th.textContent = key.charAt(0).toUpperCase() + key.slice(1); // Capitalize header
    th.style.cursor = 'pointer';
    th.title = 'Click to sort';
    th.addEventListener('click', () => {
      if (sortKey === key) {
        sortAsc = !sortAsc;
      } else {
        sortKey = key;
        sortAsc = true;
      }
      headerRow.querySelectorAll('th').forEach(h => {
        h.textContent = h.textContent.replace(/ [▲▼]$/, '');
      });
      th.textContent += sortAsc ? ' ▲' : ' ▼';
      renderRows();
    });
    headerRow.appendChild(th);
  });
  table.appendChild(headerRow);

  function makeRow(item) {
    const row = document.createElement('tr');
    visibleKeys.forEach(key => {
      const td = document.createElement('td');
      td.textContent = item[key] ?? ""; // Fill empty fields with blank
      if (key === 'Title'){
        setLink(td, item['Link'], item[key], true);
      };
      row.appendChild(td);
    });
    return row;
  }

  function renderRows() {
    while (table.rows.length > 1) table.deleteRow(1);

    const sorted = [...data].sort((a, b) => {
      if (!sortKey) return 0;
      const va = String(a[sortKey] ?? '');
      const vb = String(b[sortKey] ?? '');
      // Keep missing values at the bottom, whichever way the table is sorted
      const aMissing = va === '' || va === '-';
      const bMissing = vb === '' || vb === '-';
      if (aMissing || bMissing) return aMissing - bMissing;
      // numeric compares numbers within text by value, so "9% of 10" < "87% of 6"
      const order = va.localeCompare(vb, undefined, { numeric: true });
      return sortAsc ? order : -order;
    });

    sorted.forEach(item => table.appendChild(makeRow(item)));
  }

  renderRows();
  return table;
}
// Render the table
const container = document.getElementById('table-container');
const table = generateTable(papers.data);
if (table) container.appendChild(table);

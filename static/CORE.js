const papers = { 
 "data": [
  {
    "Title":"Core in a simple coalition formation game",
    "Citations":635,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/s003550000067"
  },
  {
    "Title":"The epsilon core of a large replica game",
    "Citations":132,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/0304-4068(83)90005-8"
  },
  {
    "Title":"Core Techniques and Algorithms in Game Programming",
    "Citations":64,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2133993494"
  },
  {
    "Title":"The core-partition of a hedonic game",
    "Citations":44,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.mathsocsci.2007.05.007"
  },
  {
    "Title":"Instructional objectives to core-gameplay: a serious game design technique",
    "Citations":34,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/2658537.2658696"
  },
  {
    "Title":"Core HTML5 Canvas: Graphics, Animation, and Game Development",
    "Citations":32,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2468147134"
  },
  {
    "Title":"Coalitional game with fuzzy payoffs and credibilistic core",
    "Citations":28,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/s00500-010-0632-9"
  },
  {
    "Title":"The Inner Core of an n-Person Game",
    "Citations":23,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1006\/game.1994.1025"
  },
  {
    "Title":"Game-Theoretic Analysis of Decentralized Core Allocation Schemes on Many-Core Systems",
    "Citations":15,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7873\/date.2013.305"
  },
  {
    "Title":"The Assignment Game I: The Core",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7249\/r0874"
  },
  {
    "Title":"The Core of a Partition Function Game",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3123641956"
  },
  {
    "Title":"Core Game Dynamics Scale",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1037\/t75278-000"
  },
  {
    "Title":"The Epsilon Core of a Large Game",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1586096514"
  },
  {
    "Title":"The assignment game: Refined core",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2788376293"
  },
  {
    "Title":"Generic 3D RPG Game Engine \u2013 Core Engine",
    "Citations":0,
    "Game Engine - Actual":"Core Engine",
    "Link":"https:\/\/openalex.org\/W3033376477"
  },
  {
    "Title":"Cooperative Game Theory and the Core",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4135\/9789353885694.n53"
  },
  {
    "Title":"A rubric on Core Game Mechanics",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5324\/h0f9e633"
  },
  {
    "Title":"Universal Logic Core for Board Game Simulation",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7197124258"
  },
  {
    "Title":"The Game Core",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1201\/9781003542193-5"
  },
  {
    "Title":"The core rigidity of Japanese home video game companies",
    "Citations":11,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7880\/abas.0190921a"
  },
  {
    "Title":"Elongation of the Core in an Assignment Game",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.21236\/ada198445"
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
      let va = a[sortKey];
      let vb = b[sortKey];
      const aNum = (va !== '' && va !== null && va !== undefined) ? Number(va) : null;
      const bNum = (vb !== '' && vb !== null && vb !== undefined) ? Number(vb) : null;
      if (aNum !== null && !isNaN(aNum) && bNum !== null && !isNaN(bNum)) {
        return sortAsc ? aNum - bNum : bNum - aNum;
      }
      va = String(va ?? '');
      vb = String(vb ?? '');
      return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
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

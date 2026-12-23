const papers = { 
 "data": [
  {
    "Title":"User experience evaluation of 2D side-scrolling game developed using Overlap2D game editor and LibGDX game engine",
    "Citations":7,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/doi.org\/10.23919\/mipro.2018.8400284"
  },
  {
    "Title":"Static Program Analysis for Identifying Energy Bugs in Graphics-Intensive Mobile Apps",
    "Citations":16,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/doi.org\/10.1109\/mascots.2016.28"
  },
  {
    "Title":"Rancang Bangun \"Chomical\": Game Tower Defense dengan Menerapkan Eksperimen Kimia Menggunakan Kerangka Kerja libGDX",
    "Citations":15,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W2332903159"
  },
  {
    "Title":"The development of \u201cI Sangging Lobangkara\u201d balinese folklore as an android based game",
    "Citations":9,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/doi.org\/10.1088\/1742-6596\/1516\/1\/012012"
  },
  {
    "Title":"PEMBUATAN GAME \u2018MATH TASK\u2019 DENGAN METODE FUZZY TSUKAMOTO",
    "Citations":6,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W2781810165"
  },
  {
    "Title":"Investigating combinations of machine learning and classification techniques in a game environment",
    "Citations":3,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/doi.org\/10.1109\/fskd.2016.7603367"
  },
  {
    "Title":"An Evaluation of the Framework Libgdx when Developing a Game Prototype for Android Devices.",
    "Citations":2,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W264998901"
  },
  {
    "Title":"Comparison of capabilities of the Unity environment and LibGDX in terms of computer game development",
    "Citations":2,
    "Game Engine - Actual":"Unity, LibGDX",
    "Link":"https:\/\/doi.org\/10.35784\/jcsi.2735"
  },
  {
    "Title":"APPLICATION OF MULTI-AGENT APPROACH IN THE PROCESS OF IMPLEMENTATION OF THE GAME PROGRAM \"BACTERIAL WAR\"",
    "Citations":1,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/doi.org\/10.15421\/40270636"
  },
  {
    "Title":"Software Development Based on the LibGDX Physics Engine",
    "Citations":0,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W2350580681"
  },
  {
    "Title":"Rancang Bangun Game Mobile Matematika Menggunakan Algoritma Linear Congruential Generator",
    "Citations":0,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W2564038389"
  },
  {
    "Title":"Cross-platform mobile game development",
    "Citations":0,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W2598775021"
  },
  {
    "Title":"Pembuatan game hello jogging berbasis android dengan menggunakan framework libgdx",
    "Citations":0,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W2617291163"
  },
  {
    "Title":"Game-based learning approach for learning",
    "Citations":0,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W2978426906"
  },
  {
    "Title":"Smartphone-based plant leaf area meter",
    "Citations":0,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/doi.org\/10.1088\/1755-1315\/839\/3\/032032"
  },
  {
    "Title":"Digitising a Turn-Based Strategy Board Game: Implementation of Spellcaster Using the Mini-Max Algorithm",
    "Citations":0,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/doi.org\/10.62051\/ijcsit.v4n3.06"
  },
  {
    "Title":"Gamificaci\u00f3n de Microprocesadores",
    "Citations":0,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W7169980523"
  },
  {
    "Title":"Development of an AI-Powered Computer Game",
    "Citations":0,
    "Game Engine - Actual":"LibGDX",
    "Link":"https:\/\/openalex.org\/W7219274585"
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

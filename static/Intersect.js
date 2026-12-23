const papers = { 
 "data": [
  {
    "Title":"Instructional and Gaming Elements: What Are They and Where Do They Intersect?",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1017\/cbo9781107280137.004"
  },
  {
    "Title":"Fixing Intersect Regions in Racetrack Generation",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/dsit67006.2025.11390032"
  },
  {
    "Title":"Digital Game-Based Learning: Foundations, Applications, and Critical Issues",
    "Citations":48,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1093\/acrefore\/9780190264093.013.1438"
  },
  {
    "Title":"Demo overview-Matryoshka: design of NDN multiplayer online game",
    "Citations":7,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/2660129.2660139"
  },
  {
    "Title":"Scaffolding Self-regulated Learning in Game-Based Learning Environments Based on Complex Systems Theory",
    "Citations":7,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-11647-6_7"
  },
  {
    "Title":"Hack, Slash & Backstab: A Post-Mortem of University Game Development at Scale",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.14434\/ijdl.v12i1.31263"
  },
  {
    "Title":"Exploring the Use of Machine Learning as Game Mechanic \u2013 Demonstrative Learning Multiplayer Game Prototype",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/mipr49039.2020.00087"
  },
  {
    "Title":"Design and Development of the \u201cPETUALANGAN AKSA\u201d Game as Javanese Alphabet Introduction Media",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.17509\/edsence.v5i2.65067"
  },
  {
    "Title":"EEMOTIONAL INTELLIGENCE IN GAME ELEMENTS FOR FORMING HIGHER FEELINGS IN ACTIVE AND DEEPER LEARNING",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.28925\/2414-0325.2024.162"
  },
  {
    "Title":"Game User Research as a Service",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.13140\/rg.2.1.1137.2409"
  },
  {
    "Title":"Multiplayer Game-Based Language Learning",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.4018\/978-1-7998-9732-3.ch021"
  },
  {
    "Title":"Crafting virtual cities: procedural generation of 3D urban environments with general-purpose game engines",
    "Citations":0,
    "Game Engine - Actual":"Unreal Engine, Unity",
    "Link":"https:\/\/doi.org\/10.1080\/14626268.2026.2692347"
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

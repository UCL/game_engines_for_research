const papers = { 
 "data": [
  {
    "Title":"An experience report and analysis of Java technologies in undergraduate game programming courses",
    "Citations":5,
    "Game Engine - Actual":"Slick, LWJGL, jMonkeyEngine",
    "Link":"https:\/\/openalex.org\/W2806277864"
  },
  {
    "Title":"2D Game Engine Design with GPU Optimization",
    "Citations":1,
    "Game Engine - Actual":"LWJGL",
    "Link":"https:\/\/doi.org\/10.1109\/icirca65293.2025.11089529"
  },
  {
    "Title":"Evaluation of instance-based feature subset selection algorithm for maintainability prediction",
    "Citations":5,
    "Game Engine - Actual":"LWJGL",
    "Link":"https:\/\/doi.org\/10.1109\/icacci.2017.8126050"
  },
  {
    "Title":"Modeling intelligent agent beliefs in a card game scenario",
    "Citations":2,
    "Game Engine - Actual":"LWJGL",
    "Link":"https:\/\/doi.org\/10.1117\/12.2000238"
  },
  {
    "Title":"Utveckling av terr\u00e4ng och partikeleffekter med Lightweight Java Game Library (LWJGL)",
    "Citations":0,
    "Game Engine - Actual":"LWJGL",
    "Link":"https:\/\/openalex.org\/W1529265153"
  },
  {
    "Title":"RAZVOJ IGRE S LWJGL BIBLIOTEKOM",
    "Citations":0,
    "Game Engine - Actual":"LWJGL",
    "Link":"https:\/\/openalex.org\/W2936685792"
  },
  {
    "Title":"Hidden-line-surface-removal algorithms.",
    "Citations":0,
    "Game Engine - Actual":"LWJGL",
    "Link":"https:\/\/openalex.org\/W7248335145"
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

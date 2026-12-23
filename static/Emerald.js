const papers = { 
 "data": [
  {
    "Title":"Serious games and eating behaviors: A systematic review of the last 5 years (2018\u20132022)",
    "Citations":32,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.3389\/fnut.2022.978793"
  },
  {
    "Title":"Preparing for Multidisciplinary Decision-Making Using Role-Playing Games on Sustainability in Virtual Exchanges",
    "Citations":6,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-76418-9_7"
  },
  {
    "Title":"Participatory Design Method to Unfold Educational Game Design Issues: A Systematic Review of Trends and Outcome",
    "Citations":27,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/infoman.2019.8714678"
  },
  {
    "Title":"Emerald City: A Roleplaying Sustainability Game",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.7135\/upo9780857284006.017"
  },
  {
    "Title":"Qualitative Evidence Synthesis of Juiciness Components in Educational Game Design: A Thematic Meta-Synthesis Using the MDA Framework",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7112951417"
  },
  {
    "Title":"Video game - IMBA \/ WORLD",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.21960087"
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

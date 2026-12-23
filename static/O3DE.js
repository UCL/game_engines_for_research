const papers = { 
 "data": [
  {
    "Title":"Analyzing maintainability factors in open-source game engines: implications for game developers",
    "Citations":8,
    "Game Engine - Actual":"O3DE",
    "Link":"https:\/\/doi.org\/10.1007\/s11042-025-20899-8"
  },
  {
    "Title":"Capsule: Efficient Player Isolation for Datacenters",
    "Citations":0,
    "Game Engine - Actual":"O3DE",
    "Link":"https:\/\/doi.org\/10.1145\/3721250.3742988"
  },
  {
    "Title":"The UoC Virtual Campus 3D Geospatial Data Infrastructure",
    "Citations":0,
    "Game Engine - Actual":"Unity, Unreal Engine, O3DE, Three.js",
    "Link":"https:\/\/doi.org\/10.5194\/isprs-annals-xi-4-2026-349-2026"
  },
  {
    "Title":"Block-Offset Spatial Storage Engine",
    "Citations":0,
    "Game Engine - Actual":"Unreal Engine, Unity, Godot, O3DE",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.21303987"
  },
  {
    "Title":"LLM-Guided Procedural Content Generation: A Multi-Engine 3D Level Generation Framework",
    "Citations":0,
    "Game Engine - Actual":"Unity, Unreal Engine, O3DE, Godot, Castle Game Engine",
    "Link":"https:\/\/doi.org\/10.1109\/acroset70960.2026.11742338"
  },
  {
    "Title":"Interactive Runtime Visualization of Robotic Software Behavior with O3DE and ROS2",
    "Citations":0,
    "Game Engine - Actual":"O3DE",
    "Link":"https:\/\/doi.org\/10.1109\/vissoft71254.2026.00038"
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

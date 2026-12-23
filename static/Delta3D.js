const papers = { 
 "data": [
  {
    "Title":"The Delta3D open source game engine.",
    "Citations":69,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/doi.org\/10.1109\/mcg.2005.67"
  },
  {
    "Title":"Delta3D: A Complete Open Source Game and Simulation Engine for Building Military Training Systems",
    "Citations":72,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/doi.org\/10.1177\/154851290600300302"
  },
  {
    "Title":"A Game-Engine-Based Platform for Modeling and Computing Artificial Transportation Systems",
    "Citations":49,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/doi.org\/10.1109\/tits.2010.2103400"
  },
  {
    "Title":"Designing and Developing Effective Training Games for the US Navy",
    "Citations":37,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/openalex.org\/W177797259"
  },
  {
    "Title":"An adaptable virtual engineering platform for distributed design based on open source game technology",
    "Citations":13,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/j.advengsoft.2011.08.002"
  },
  {
    "Title":"Game AI in Delta3D",
    "Citations":6,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/doi.org\/10.1109\/cig.2007.368114"
  },
  {
    "Title":"Realistic vehicle driving simulator with dynamic terrain deformation",
    "Citations":4,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/doi.org\/10.1109\/icma.2009.5246436"
  },
  {
    "Title":"Enabling immersive simulation.",
    "Citations":2,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/doi.org\/10.2172\/978913"
  },
  {
    "Title":"FIRE FIGHTING SIMULATION USING GAME MACHINE OPEN SOURCE",
    "Citations":1,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/openalex.org\/W253177"
  },
  {
    "Title":"Survey of Available Artificial Intelligence Technologies for Addition Into Delta3D",
    "Citations":1,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/openalex.org\/W1562140212"
  },
  {
    "Title":"Constructing virtual parallel system for offshore oil subsea production",
    "Citations":1,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/doi.org\/10.1109\/soli.2012.6273568"
  },
  {
    "Title":"Virtual Environments for Hand Rehabilitation with Force Feedback",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-319-43518-3_44"
  },
  {
    "Title":"Design of an Object Oriented and Modular Architecture for a Naval Tactical Simulator using Delta3D's Game Manager",
    "Citations":1,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/openalex.org\/W291022939"
  },
  {
    "Title":"Application of the Finite State Machine to Simulation Training System",
    "Citations":0,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/openalex.org\/W2376282483"
  },
  {
    "Title":"Distributed Simulation of Underwater Warfare based on Standard Synthetic Environment",
    "Citations":0,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/openalex.org\/W2741943654"
  },
  {
    "Title":"Design and task analysis for a game-based shiphandling simulator using an open source game engine (DELTA3D)",
    "Citations":0,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/openalex.org\/W334850620"
  },
  {
    "Title":"Design and Implementation of a Small Plant Scene Interactive Animation System Based on Delta3D Game Engine",
    "Citations":0,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/doi.org\/10.1109\/aeeca59734.2023.00137"
  },
  {
    "Title":"Design of a Ship Handling Game-based Simulator Using Delta3D Game Engine",
    "Citations":0,
    "Game Engine - Actual":"Delta3D",
    "Link":"https:\/\/openalex.org\/W768403132"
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

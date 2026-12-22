const papers = { 
 "data": [
  {
    "Title":"Evaluation of Game Engines for Cross-Platform Development of Mobile Serious Games for Health.",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2345396441"
  },
  {
    "Title":"PandaEPL: a library for programming spatial navigation experiments.",
    "Citations":17,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3758\/s13428-013-0322-5"
  },
  {
    "Title":"Google Sketchup for Game Design: Beginner's Guide",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2235784797"
  },
  {
    "Title":"Analyzing Strengths and Weaknesses of Modern Game Engines",
    "Citations":35,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7763\/ijcte.2023.v15.1330"
  },
  {
    "Title":"Design of a Low Cost Multiple User Virtual Environment for Rehabilitation (MUVER) of Patients with Stroke",
    "Citations":21,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3233\/978-1-58603-964-6-319"
  },
  {
    "Title":"A Novel Realizer of Conversational Behavior for Affective and Personalized Human Machine Interaction - EVA U-Realizer",
    "Citations":15,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2801373413"
  },
  {
    "Title":"A Novel Unity-based Realizer for the Realization of Conversational Behavior on Embodied Conversational Agents",
    "Citations":13,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2780246870"
  },
  {
    "Title":"UAV Testbed Training Platform development using Panda3d",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1108\/ir-01-2015-0017"
  },
  {
    "Title":"Panda3D 1.6 Game Engine Beginner's Guide",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2338207193"
  },
  {
    "Title":"High-Level Specification of Games",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-642-03737-5_22"
  },
  {
    "Title":"CarDriver: Using Python and Panda3D to contruct a virtual environment for teaching driving",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1849048310"
  },
  {
    "Title":"A comparison of game engines and languages",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1488981289"
  },
  {
    "Title":"Roadwork Site 3D Virtual Visualization Using Open Source Game Engine and Open Information Transfer",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.22260\/isarc2014\/0094"
  },
  {
    "Title":"PyBatchRender: A Python Library for Batched 3D Rendering at Up to One Million FPS",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.48550\/arxiv.2601.01288"
  },
  {
    "Title":"retrobench",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.24686840"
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

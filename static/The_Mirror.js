const papers = { 
 "data": [
  {
    "Title":"An augmented reality home-training system based on the mirror training and imagery approach",
    "Citations":92,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.3758\/s13428-013-0412-4"
  },
  {
    "Title":"Virtual reality for pediatric neuro-rehabilitation: Adaptive visual feedback of movement to engage the mirror neuron system",
    "Citations":37,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/embc.2016.7592058"
  },
  {
    "Title":"Playing the mirror game in virtual reality with an autonomous character",
    "Citations":11,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1038\/s41598-022-25197-z"
  },
  {
    "Title":"Serious Games for Reflective Learning: Experiences from the MIRROR Project",
    "Citations":11,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.4018\/978-1-4666-2848-9.ch023"
  },
  {
    "Title":"Bunce Island: Through the Mirror \u2013 Epic Games\u2019 MetaHumans and the trans-Atlantic slave trade",
    "Citations":5,
    "Game Engine - Actual":"Unreal Engine",
    "Link":"https:\/\/doi.org\/10.1080\/14788810.2023.2208989"
  },
  {
    "Title":"\"Diana frente al espejo\": Una propuesta de videojuego para la prevenci\u00f3n de la violencia de pareja entre j\u00f3venes",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W3109145707"
  },
  {
    "Title":"SynchroMouse: A Game of Improvised Joint Action",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/3311957.3359482"
  },
  {
    "Title":"Me behind the mirror: a video game reflecting school bullying",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.17760\/d20420742"
  },
  {
    "Title":"Within the Mirror: A Narrative RPG to Empathize About Mental Health",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/cog64752.2025.11114104"
  },
  {
    "Title":"Through the Mirror: A Serious Game for Interspecies Amiable Cohabitation and Urban Reimagining",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.56177\/eon.6.4.2025.art.11"
  },
  {
    "Title":"Me behind the mirror: a video game reflecting school bullying.",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7221383194"
  },
  {
    "Title":"Through the Mirror: A Narrative-Driven Serious Game for Visual Accessibility Education",
    "Citations":0,
    "Game Engine - Actual":"Godot",
    "Link":"https:\/\/openalex.org\/W7236939968"
  },
  {
    "Title":"Brain\u2013computer interface game applications for combined neurofeedback and biofeedback treatment for children on the autism spectrum",
    "Citations":125,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.3389\/fneng.2014.00021"
  },
  {
    "Title":"A Brain\u2013Computer Interface-Based Action Observation Game That Enhances Mu Suppression",
    "Citations":25,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/tnsre.2018.2878249"
  },
  {
    "Title":"TARBoard: Tangible Augmented Reality System for Table-top Game Environment \u2217",
    "Citations":29,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W32434360"
  },
  {
    "Title":"Sound Reflections in an audio-based game for visually impaired children",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W909687944"
  },
  {
    "Title":"Design and research of VR interactive game based on mirror elements",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1117\/12.2671432"
  },
  {
    "Title":"3D Avatar Customizer for Multiplayer Endless Runner Game",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/doi.org\/10.11113\/ijic.v15n1.496"
  },
  {
    "Title":"Cognitive Game Experiments ; 1 : Mirror Image Tracing",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7145556223"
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

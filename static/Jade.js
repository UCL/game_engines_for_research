const papers = { 
 "data": [
  {
    "Title":"JGOMAS: New Approach to AI Teaching",
    "Citations":29,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/te.2008.925764"
  },
  {
    "Title":"An innovative design approach to build virtual environment systems",
    "Citations":28,
    "Game Engine - Actual":"JADE",
    "Link":"https:\/\/doi.org\/10.1145\/769953.769970"
  },
  {
    "Title":"JGOMAS: game-oriented multi-agent system based on jade",
    "Citations":12,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/1178823.1178844"
  },
  {
    "Title":"Gamification and BIM - The didactic guidance of decentralised interactions of a real-life BIM business game for higher education",
    "Citations":11,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.22260\/isarc2021\/0126"
  },
  {
    "Title":"Understanding BIM through a Simulation Game - Case study of Indian Students subjected to this course",
    "Citations":6,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.22260\/isarc2023\/0044"
  },
  {
    "Title":"BIM Game: A Testing Ground for Specifying, Modelling, Evaluating and Visualising Information in IFC Formats",
    "Citations":5,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-981-99-4049-3_52"
  },
  {
    "Title":"JADE - An Experimenting in Distributed Simulation Based Joint Tactical Training",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2108679921"
  },
  {
    "Title":"Usability inspections based on heuristics: towards a state of practices and requirements for support",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/3660515.3661330"
  },
  {
    "Title":"title.alternative",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7119334633"
  },
  {
    "Title":"GAME BASED LEARNING WITHIN VIRTUAL EDUCATION SPACE",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7132554792"
  },
  {
    "Title":"Mayhem in Online Game and Virtual Environment Development",
    "Citations":0,
    "Game Engine - Actual":"JADE (Java Adaptive Dynamic Environment)",
    "Link":"https:\/\/doi.org\/10.2312\/egs.20011043"
  },
  {
    "Title":"An Approach for Integrating 3D Virtual Worlds with Multiagent Systems",
    "Citations":27,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/waina.2011.15"
  },
  {
    "Title":"Survey: Development and Analysis of a Games-Based Crisis Scenario Generation System",
    "Citations":11,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-319-40259-8_8"
  },
  {
    "Title":"A Framework for Developing Multi-Agent Systems in Ambient Intelligence Scenarios",
    "Citations":6,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.65109\/kutw9536"
  },
  {
    "Title":"A Framework for Developing Multi-Agent Systems in Ambient Intelligence Scenarios",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2271116565"
  },
  {
    "Title":"An Integrated Architecture for Multiagent Virtual Worlds for Performing Adaptive Testing Games.",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2402293347"
  },
  {
    "Title":"A Framework for Developing Multi-Agent Systems in Ambient Intelligence Scenarios (Demonstration)",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2188148862"
  },
  {
    "Title":"RADIO GHOST",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7127215513"
  },
  {
    "Title":"Avoiding God Agents: An Empirical Solution to Architecting Standalone Multi-Agent Systems with Multi-Aspect Agents",
    "Citations":0,
    "Game Engine - Actual":"GUSU",
    "Link":"https:\/\/doi.org\/10.3390\/software5040048"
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

const papers = { 
 "data": [
  {
    "Title":"Development of a Web-Based First-Person Game of the Legend of Toar and Lumimuut Using Three.js",
    "Citations":0,
    "Game Engine - Actual":"Three.js",
    "Link":"https:\/\/doi.org\/10.58602\/jaiti.v4i2.261"
  },
  {
    "Title":"Development of the hockey player exertion game",
    "Citations":1,
    "Game Engine - Actual":"Flame",
    "Link":"https:\/\/openalex.org\/W7219562613"
  },
  {
    "Title":"Evaluation of a Digital Game-Based Learning Program for Enhancing Youth Mental Health: A Structural Equation Modeling of the Program Effectiveness",
    "Citations":42,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.2196\/mental.5656"
  },
  {
    "Title":"Fire simulation-based adaptation of SmartRescue App for serious game: Design, setup and user experience",
    "Citations":36,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/j.engappai.2015.06.012"
  },
  {
    "Title":"Game-based Simulation of Distributed Denial of Service (DDoS) Attack and Defense Mechanisms of Critical Infrastructures",
    "Citations":11,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/aina.2013.66"
  },
  {
    "Title":"Analysis of Flutter Mobile Game Implementation with Flame Library in Indonesian History Education for Students",
    "Citations":3,
    "Game Engine - Actual":"Flame",
    "Link":"https:\/\/doi.org\/10.1109\/icimcis63449.2024.10956369"
  },
  {
    "Title":"A Study on the Development of a VR Game to Experience the Fire Evacuation and its Effect Analysis",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.7583\/jkgs.2020.20.2.153"
  },
  {
    "Title":"FireVolleyball: multi-player interactive game providing a sense of touching fire",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/1873951.1874114"
  },
  {
    "Title":"A Flame Work of Park Redevelopment Design by Simulation Game",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5632\/jila.69.671"
  },
  {
    "Title":"2-D Diffusion Game",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.4231\/d37h1dn67"
  },
  {
    "Title":"FireImpact-Fracture: Unreal Engine-Python framework for interactive thin-shell fracture with flame-induced material weakening",
    "Citations":0,
    "Game Engine - Actual":"Unreal Engine",
    "Link":"https:\/\/doi.org\/10.1016\/j.softx.2026.102723"
  },
  {
    "Title":"The Olympic Flame: Can a short computer game teach Olympic values to elementary school children? An exploratory pre-post study with embedded value dilemmas",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.17605\/osf.io\/q8euz"
  },
  {
    "Title":"A Technique for Building 3D Game Characters from Cartoon Character Images Using Deep 3D Face Reconstruction",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.22819\/kscg.2023.36.2.006"
  },
  {
    "Title":"NARCSim an agent-based illegal drug market simulation",
    "Citations":12,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/icegic.2009.5293584"
  },
  {
    "Title":"Study on Virtual Reality System for Mine Fire Emergency Rescue Training",
    "Citations":2,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/openalex.org\/W2362466519"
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

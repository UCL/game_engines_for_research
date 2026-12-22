const papers = { 
 "data": [
  {
    "Title":"Zero-Determinant Strategies in Iterated Public Goods Game",
    "Citations":150,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1038\/srep13096"
  },
  {
    "Title":"To enforce or not to enforce? The use of collaborative interfaces to promote social skills in children with high functioning autism spectrum disorder",
    "Citations":68,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1177\/1362361312451526"
  },
  {
    "Title":"Game\u2010Theoretic Modelling of Transboundary Pollution",
    "Citations":55,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/1467-6419.00084"
  },
  {
    "Title":"Sensor networks as video game input devices",
    "Citations":32,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/1328202.1328210"
  },
  {
    "Title":"Stochastic game logic",
    "Citations":20,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/s00236-012-0156-0"
  },
  {
    "Title":"The European Road Pricing Game: How to Enforce Optimal Pricing in High-Transit Countries Under Asymmetric Information",
    "Citations":13,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2139\/ssrn.1934136"
  },
  {
    "Title":"A monitor solution to enforce legal transition firing sequences problems by using Petri nets",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/coase.2014.6899359"
  },
  {
    "Title":"Emotions enforce fairness norms (a simple model of strong reciprocity)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1557495038"
  },
  {
    "Title":"Conceptual Priming for In-game BCI Training",
    "Citations":20,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/2808228"
  },
  {
    "Title":"Teaching Objectives of a Simulation Game for Computer Security",
    "Citations":27,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.21236\/ada435221"
  },
  {
    "Title":"Evolutionary Game Analysis on Environmental Pollution Problem",
    "Citations":19,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2361496545"
  },
  {
    "Title":"Neighbor Selection Game in Wireless Ad Hoc Networks",
    "Citations":17,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/s11277-012-0711-6"
  },
  {
    "Title":"Game Theory and International Environmental Cooperation: Any Practical Application?",
    "Citations":22,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4337\/9781840648218.00008"
  },
  {
    "Title":"Homogeneous accelerometer-based sensor networks for game interaction",
    "Citations":10,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/1953005.1953006"
  },
  {
    "Title":"Teaching Objectives of a Simulation Game for Computer Security",
    "Citations":11,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.28945\/2666"
  },
  {
    "Title":"Affective Conditional Modifiers in Adaptive Video Game Music",
    "Citations":5,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/3616195.3616222"
  },
  {
    "Title":"Six Sigma and the Video Game Industry",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/csci62032.2023.00084"
  },
  {
    "Title":"Deep Learning Approach Towards T-Rex Game",
    "Citations":0,
    "Game Engine - Actual":"Pygame",
    "Link":"https:\/\/openalex.org\/W7217340369"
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

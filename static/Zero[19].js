const papers = { 
 "data": [
  {
    "Title":"Zero-Determinant Strategies in Iterated Public Goods Game",
    "Citations":150,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1038\/srep13096"
  },
  {
    "Title":"Reforming Fiscal Federalism and Local Government: Beyond the Zero-Sum Game",
    "Citations":110,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1787\/9789264119970-en"
  },
  {
    "Title":"Quadratic stochastic operators and zero-sum game dynamics",
    "Citations":102,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1017\/etds.2013.109"
  },
  {
    "Title":"Spreading cybersecurity awareness via gamification: zero-day game",
    "Citations":31,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/s41870-024-01810-4"
  },
  {
    "Title":"Evolution as a zero-sum game for energy",
    "Citations":50,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2752042235"
  },
  {
    "Title":"Recursive Zero-Sum Stochastic Differential Game",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/icicta.2008.116"
  },
  {
    "Title":"Zero-sum two-person game",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/1-4020-0611-x_1138"
  },
  {
    "Title":"Jargon alert: Zero-sum game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1483476627"
  },
  {
    "Title":"Outsourcing: a zero-sum game?",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.9774\/gleaf.978-1-909493-60-5_5"
  },
  {
    "Title":"Players in a Zero-Sum Game.",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2993406454"
  },
  {
    "Title":"Beating the Zero-Sum Game, Together.",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3024855119"
  },
  {
    "Title":"non-zero sum game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3153162926"
  },
  {
    "Title":"Outsourcing: a zero-sum game?",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4324\/9781351280563-4"
  },
  {
    "Title":"Symmetric zero-sum two-person game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/1-4020-0611-x_1028"
  },
  {
    "Title":"Money: A Zero-Sum Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2139\/ssrn.4446995"
  },
  {
    "Title":"ZERO SUM GAME",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W562595989"
  },
  {
    "Title":"Insurance, a Zero Sum Game?",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.58079\/15fi1"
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

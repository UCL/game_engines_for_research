const papers = { 
 "data": [
  {
    "Title":"Extending SAGE: a simple adaptable game engine",
    "Citations":0,
    "Game Engine - Actual":"SAGE",
    "Link":"https:\/\/openalex.org\/W384363862"
  },
  {
    "Title":"Core in a simple coalition formation game",
    "Citations":635,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/s003550000067"
  },
  {
    "Title":"Simple Constrained Bargaining Game",
    "Citations":15,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2181621355"
  },
  {
    "Title":"A Simple \u2018Pig\u2019 Game",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/j.1467-9639.2007.00307.x"
  },
  {
    "Title":"A Simple Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1201\/9781315363868-4"
  },
  {
    "Title":"A Simple Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3187100978"
  },
  {
    "Title":"Simple Game Engine",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7135701988"
  },
  {
    "Title":"The Effect of a Simple Simulation Game on Long-Term Vocabulary Retention",
    "Citations":102,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1558\/cj.v33i2.26063"
  },
  {
    "Title":"Statistical equilibrium in simple exchange games II. The redistribution game",
    "Citations":41,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1140\/epjb\/e2007-00338-5"
  },
  {
    "Title":"Game-Based Evacuation Drills Using Simple Augmented Reality",
    "Citations":23,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/icalt.2016.71"
  },
  {
    "Title":"A simple game simulating quantum measurements of qubits",
    "Citations":16,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1119\/1.5036620"
  },
  {
    "Title":"The Solution of a Simple Game",
    "Citations":13,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/0025570x.1972.11976241"
  },
  {
    "Title":"Simple Mediation in a Cheap-Talk Game",
    "Citations":8,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3390\/g14030047"
  },
  {
    "Title":"A differential game of simple approach in manifolds",
    "Citations":15,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/0021-8928(93)90097-6"
  },
  {
    "Title":"A Simple Health-Based Game for Children",
    "Citations":9,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/comapp.2018.8460213"
  },
  {
    "Title":"Moral Values from Simple Game Play",
    "Citations":8,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-642-37210-0_7"
  },
  {
    "Title":"Simple Strategies in a Challenging Game",
    "Citations":7,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.14530\/se.2015.3.007-015"
  },
  {
    "Title":"A simple indeterminate infinite game",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1515\/9781614518044.205"
  },
  {
    "Title":"BANKRUPT A Deceptively Simple Business Strategy Game",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2601997086"
  },
  {
    "Title":"Simple shooting game engine in Python",
    "Citations":1,
    "Game Engine - Actual":"wxgame2",
    "Link":"https:\/\/doi.org\/10.1504\/ijcvr.2015.068801"
  },
  {
    "Title":"A Simple Computer Game for Learning Mathematics",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2786931106"
  },
  {
    "Title":"It's a Simple Game, Really",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1542432035"
  },
  {
    "Title":"A Simple Marketing Game Uniquely Scored",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/00220310.1972.11646102"
  },
  {
    "Title":"Chapter 10: A Simple Game of Pong",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1515\/9781942270218-011"
  },
  {
    "Title":"A Simple Token Game and its Logic",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.29007\/6wtm"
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

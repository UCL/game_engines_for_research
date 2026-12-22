const papers = { 
 "data": [
  {
    "Title":"Evaluation of Game Engines for Cross-Platform Development of Mobile Serious Games for Health.",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2345396441"
  },
  {
    "Title":"The Role of Game Engines in Game Development and Teaching",
    "Citations":25,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5772\/intechopen.1002257"
  },
  {
    "Title":"Coverage in Arbit rary 3D Environments The Art Gallery Problem in Shooter Games",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2184740672"
  },
  {
    "Title":"Skype4Games",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1145\/1326257.1326260"
  },
  {
    "Title":"Porting and Implementation of a 3D Cube Game using Android NDK(Native Development Kit)",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.9728\/dcs.2013.14.3.381"
  },
  {
    "Title":"Towards Interfacing BDI With 3D Graphics Engines",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W818671459"
  },
  {
    "Title":"Developing 3D Games Authoring Tool with Irrlicht Game Engine",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1032265126"
  },
  {
    "Title":"GAME 3D \u201cCHAMELEON CAPABILITY\u201d MENGGUNAKANIRRLICHT ENGINE Dan AUDIERE ENGINE",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2610776156"
  },
  {
    "Title":"Generation of 3D autostereoscopic integral images using computer simulated imaging systems.",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W296925195"
  },
  {
    "Title":"Hur g\u00f6r man egentligen? : Konstruktion av en spelmotor",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W405666839"
  },
  {
    "Title":"Behavior Oriented Multiplayer Online Role Playing Game: The Study and Implementation of The Graphics Systems",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W95455945"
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

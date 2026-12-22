const papers = { 
 "data": [
  {
    "Title":"PHAT: Physical Human Activity Tester",
    "Citations":13,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-642-40846-5_5"
  },
  {
    "Title":"Jmonkeyengine 3.0 Game Development : A Practical Guide",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2575288298"
  },
  {
    "Title":"An experience report and analysis of Java technologies in undergraduate game programming courses",
    "Citations":5,
    "Game Engine - Actual":"Slick, LWJGL, jMonkeyEngine",
    "Link":"https:\/\/openalex.org\/W2806277864"
  },
  {
    "Title":"Development of a 3D Game Engine Radish and Its Application to Architecture Comparisons",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.9762\/digraj.4.1_1"
  },
  {
    "Title":"ajME: making game engines autonomic",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1145\/1823818.1823823"
  },
  {
    "Title":"jMonkeyEngine 3.0 Cookbook",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W17050989"
  },
  {
    "Title":"Design and Development of Novel Android 3D 3rd Person Shooting Game",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-981-10-8276-4_29"
  },
  {
    "Title":"APLIKASI \"XIVARIA EDITOR\" DAN GAME ACTION TACTICAL TURN BASED 3D \"XIVARIA WAR\" DENGAN PENDEKATAN ARTIFICIAL INTELLIGENCE MENGGUNAKAN JMONKEYENGINE 2.0",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W159922813"
  },
  {
    "Title":"Tvorba 3D her pomoc\u00ed jMonkeyEngine 3.0",
    "Citations":0,
    "Game Engine - Actual":"jMonkeyEngine",
    "Link":"https:\/\/openalex.org\/W2468923343"
  },
  {
    "Title":"ANALISIS DAN PERANCANGAN PROTOTIPE GAME TURN BASED STRATEGY \"CARDVENTURE\" DENGAN MENGGUNAKAN JAVA 2D DAN JMONKEYENGINE",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W947345883"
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

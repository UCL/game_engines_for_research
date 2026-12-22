const papers = { 
 "data": [
  {
    "Title":"Virtual Reality Technologies and Real Life Applications",
    "Citations":10,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.70593\/978-81-982935-1-0"
  },
  {
    "Title":"The Fry chronicles",
    "Citations":11,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W659252655"
  },
  {
    "Title":"Jogos digitais : uma experi\u00eancia de aprendizagem de l\u00edngua inglesa em uma escola p\u00fablica",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.14393\/ufu.di.2017.404"
  },
  {
    "Title":"Light-Air-Portals: Visual Notes on Differential Mobility",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5204\/mcj.132"
  },
  {
    "Title":"Perancangan Interior Re-Desain Kaza Bowling Center Di Surabaya",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3080081137"
  },
  {
    "Title":"MacMost.com Guide to Switching to the Mac",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W101754004"
  },
  {
    "Title":"For Wayne S. Fenton, in Memoriam",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/schbul\/sbt175"
  },
  {
    "Title":"More Than Kin and Less Than Kind: The Evolution of Family Conflict",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/condor\/107.3.727"
  },
  {
    "Title":"No One Cares About Light - A Reflection on Lighting in the Smart Home Market",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2181740384"
  },
  {
    "Title":"Kill Your Darlings (a Holonovel)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-02242-6_22"
  },
  {
    "Title":"Summer Reads: Explore this page-turning moment \u2014 Dive into summer with hot books on public health topics",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3047237192"
  },
  {
    "Title":"Venues for Ludoliteracy: Arcades, Game Caf\u00e9s, and Street Pirates",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5040\/9789048561599.ch-002"
  },
  {
    "Title":"Let\u2019s get comfy! Preventing computer pain and strain",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3200416220"
  },
  {
    "Title":"Digital Games as a Source of English Vocabulary for Finnish Writers",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1515\/9783110733945-006"
  },
  {
    "Title":"Secured Merchant Payment Using Biometric Transactions",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.38124\/ijisrt\/ijisrt24aug151"
  },
  {
    "Title":"Football freaking : surreal sums behind the beautiful game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W657741140"
  },
  {
    "Title":"IOT IN DEFENCE AND MILITARY",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7224697960"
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

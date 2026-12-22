const papers = { 
 "data": [
  {
    "Title":"Peuples autochtones et patrimonialisation de la nature prot\u00e9g\u00e9e : les San ind\u00e9sirables dans le \u00ab Central Kalahari \u00bb (Botswana) ?",
    "Citations":19,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4000\/vertigo.13669"
  },
  {
    "Title":"Une nature prot\u00e9g\u00e9e sans les peuples autochtones ? L\u2019exemple des San dans la r\u00e9serve du \u00ab Central Kalahari \u00bb (Bostwana)",
    "Citations":7,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4000\/eps.4879"
  },
  {
    "Title":"The Status of the Blue-winged Teal in California",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3175397931"
  },
  {
    "Title":"L\u2019Antiquit\u00e9 dans Game of Thrones (HBO, 2011\u2011) : une pr\u00e9sence polys\u00e9mique",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4000\/books.momeditions.3338"
  },
  {
    "Title":"Making an American Opera Career: Conductor May Valentine (1890\u20131974) and a Woman's Role(s) in the Business of Opera",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5406\/19452349.40.1.04"
  },
  {
    "Title":"\"The Most Fatal of All Faults\": Samuel Johnson on Prior's Solomon and the Need for Variety; Matthew Prior's \"Solomon on the Vanity of the World.\"",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W166771845"
  },
  {
    "Title":"Girls of Pakotai School demonstrating ti rakau (Maori stick games)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3189336545"
  },
  {
    "Title":"Infringement is the New Black: Why Fast Fashion Has Taken Over and What Designers Can Do about It",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2139\/ssrn.2196078"
  },
  {
    "Title":"The University in South America",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W59264927"
  },
  {
    "Title":"CCT-2013-11-18-Lectura 16: El joc de l\u2019Ender: un emblema de la ci\u00e8ncia-ficci\u00f3 (nom\u00e9s audio)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W655458534"
  },
  {
    "Title":"Enjeux professionnels des technologies et applications ludiques",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7162054107"
  },
  {
    "Title":"Paradise of the Pacific, vol. 29, no. 12 1916-12",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7211384262"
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

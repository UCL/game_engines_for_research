const papers = { 
 "data": [
  {
    "Title":"Voodoo software and boundary objects in game development: How developers collaborate and conflict with game engines and art tools",
    "Citations":80,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/doi.org\/10.1177\/1461444817715020"
  },
  {
    "Title":"Active voodoo dolls: a vision based input device for nonrigid control",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/ca.1998.681918"
  },
  {
    "Title":"The Time Machine and the Voodoo Doll: Exploring Customized Computer Game Controllers and Their Influence on the Experience of Play",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-73426-8_8"
  },
  {
    "Title":"The Time Machine and the Voodoo Doll: Exploring Customized Computer Game Controllers and Their Influence on the Experience of Play",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W3186593655"
  },
  {
    "Title":"Does playing video games with violent content temporarily increase aggressive inclinations? A pre-registered experimental study",
    "Citations":79,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/j.jesp.2015.10.009"
  },
  {
    "Title":"The norwegian approach to peace : an analysis of the norwegian conflict preventive involvement between Haiti and the Dominican Republic",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2256659931"
  },
  {
    "Title":"Examining the Effect of Threatened Masculinity on Gun Violence",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1177\/00332941231219789"
  },
  {
    "Title":"Social interaction and gamification with youth at risk of social exclusion: The technological approach of the Keystone project",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/j.entcom.2022.100502"
  },
  {
    "Title":"\u201cThe Name Game\u201d: A Case against Hidden Identity on Social Media during the Plastic Surgery Interview Season",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1097\/prs.0000000000007030"
  },
  {
    "Title":"A Texture Cache",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2184163708"
  },
  {
    "Title":"Illusion of Control in a Virtual Reality Setting",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1037\/e627782009-001"
  },
  {
    "Title":"Racing Simulacra? A Personal Prehistory of Racing Sims",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5204\/mcj.1728"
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

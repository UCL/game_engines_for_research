const papers = { 
 "data": [
  {
    "Title":"Pandemic Preparedness: Learning from COVID-19",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4038\/sljid.v15i1.8817"
  },
  {
    "Title":"DESIGN OF A GAME BASED LEARNING EXPERIENCE: ESCAPE ROOM IN ENVIRONMENTAL AND OCCUPATIONAL OPTOMETRY",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.21125\/iceri.2020.1318"
  },
  {
    "Title":"The Implementation of Game Pair Coupon Exchange (PCE) Towards the Results of Learning Reading and Writing Mandarin Course",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2991\/978-2-38476-038-1_42"
  },
  {
    "Title":"40 Concussions in the National Football League: Using Data to Improve Game Safety National Football League (NFL), concussions in Concussions in National Football League",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1055\/b-0045-209412"
  },
  {
    "Title":"AN ARTICLE ON DATAMINING IN GAMES AND THE SCHEMA SYSTEM",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.31435\/ijitss.4(48).2025.4474"
  },
  {
    "Title":"Descriptive analysis of managerial structures and information processing",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W772372286"
  },
  {
    "Title":"The global storage needs of a subcomputation",
    "Citations":17,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1145\/800017.800526"
  },
  {
    "Title":"Historical Catch Data From California's Commercial Passenger Fishing Vessel Fleet: Status and Comparison of Two Sources",
    "Citations":10,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2234057464"
  },
  {
    "Title":"Desenvolvimento e valida\u00e7\u00e3o do protocolo de autocuidado em doen\u00e7a falciforme (PAUT@-DF) para apoio educacional aos jovens pelo Aplicativo M\u00f3vel Globin",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2971754254"
  },
  {
    "Title":"Copyright Protection for Surveillance System Multimedia Stream with Cellular Automata Watermarking",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1950050722"
  },
  {
    "Title":"Breach of Perimeter Detection using a Wireless Sensor Network",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3017718416"
  },
  {
    "Title":"Politiche attive per favorire l'offerta di lavoro",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7224067904"
  },
  {
    "Title":"The mixed-branch threshold for scalar discounted feedback Nash equilibria",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.25027133"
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

const papers = { 
 "data": [
  {
    "Title":"Hunting in the jungle with gun and guide after large game; adapted from \"Les animaux sauvages,\" by Warren F. Kellogg ...",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5962\/bhl.title.42429"
  },
  {
    "Title":"THE SMELL OF SOPHOKLES'SALMONEUS: TECHNOLOGY, SCATOLOGY, METATHEATRE",
    "Citations":24,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1017\/rmu.2014.1"
  },
  {
    "Title":"Aroma Release of Olfactory Displays Based on Audio-Visual Content",
    "Citations":12,
    "Game Engine - Actual":"Minecraft",
    "Link":"https:\/\/doi.org\/10.3390\/app9224866"
  },
  {
    "Title":"Instream Flow Incremental Methodology (IFIM) for Modelling Fish Habitat",
    "Citations":8,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.14796\/jwmm.r176-01"
  },
  {
    "Title":"Towards a User-Friendly System for Environmental Sound Synthesis in Games",
    "Citations":1,
    "Game Engine - Actual":"Unreal Engine",
    "Link":"https:\/\/openalex.org\/W3182142085"
  },
  {
    "Title":"Mary Dooley oral history interview by Danielle Riley, April 6, 2004",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1566755608"
  },
  {
    "Title":"Study of Graphic Engine Arithmetic and Application",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2360686412"
  },
  {
    "Title":"Days of Thunder (2010 Video Game)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2990223966"
  },
  {
    "Title":"Distance-Delayed Sounds",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1201\/b22247-10"
  },
  {
    "Title":"First Grade",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1086\/453103"
  },
  {
    "Title":"Chanting Cupcake",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-16466-8_3"
  },
  {
    "Title":"Yezidi Rain-Making and Rain-Stopping Rituals in Armenia: Semantics of Mythological Motifs",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.31250\/2618-8600-2023-2(20)-139-162"
  },
  {
    "Title":"Seminole",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7134592427"
  },
  {
    "Title":"IM- (prefix)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7135543343"
  },
  {
    "Title":"Real-Time Procedural Audio for Immersive Gameplay with MetaSounds",
    "Citations":0,
    "Game Engine - Actual":"Unreal Engine",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-032-33805-1_17"
  },
  {
    "Title":"Artistic research and the \"Butterfly effect\"",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1139196488"
  },
  {
    "Title":"A Diversity of Voices in a \"Vast Wasteland\"",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W143746446"
  },
  {
    "Title":"Takeshi Kitano",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/obo\/9780199791286-0356"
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

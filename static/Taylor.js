const papers = { 
 "data": [
  {
    "Title":"Extensional Taylor Expansion",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.46298\/theoretics.26.7"
  },
  {
    "Title":"Mathematics for 3D game programming and computer graphics",
    "Citations":74,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2106321985"
  },
  {
    "Title":"Chaos in game dynamics",
    "Citations":40,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/bf00171693"
  },
  {
    "Title":"Development of Big Game Management Plans through Simulation Modeling",
    "Citations":24,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/3799195"
  },
  {
    "Title":"Charles Taylor Vorhies (1879\u20131949): Arizona's Premier Nongame Biologist",
    "Citations":10,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2181\/036.046.0104"
  },
  {
    "Title":"Player Perspective: Using Computer Game Engines for 3D Cartography",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3138\/8443-505q-m8t1-1774"
  },
  {
    "Title":"METAFORA KONSEPTUAL CINTA DALAM LIRIK LAGU TAYLOR SWIFT ALBUM RED: KAJIAN SEMANTIK KOGNITIF (CONCEPTUAL METAPHOR OF LOVE IN TAYLOR SWIFT SONGS ALBUM OF RED: A COGNITIVE SEMANTICS APPROACH)",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.26499\/metalingua.v18i1.442"
  },
  {
    "Title":"Slam kicks : basketball sneakers that changed the game",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2187936155"
  },
  {
    "Title":"Systemic NPC-Side Branching in Linear AAA Video Game Stories",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-81538-7_2"
  },
  {
    "Title":"Football memories : over 50 years of the beautiful game",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W586987373"
  },
  {
    "Title":"An American Soldier: The Wars of General Maxwell Taylor",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W624264179"
  },
  {
    "Title":"The \u2018game of life\u2019",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/00107519608222157"
  },
  {
    "Title":"Interview: With Laura Taylor, Senior UX Designer, Unity Technologies",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/doi.org\/10.1201\/9781003109389-6"
  },
  {
    "Title":"Recent Papers on Bird and Game Protection The Museum of Natural History and the Conservation of Game W. P. Taylor Report of Chief of Bureau of Biological Survey H. W. Henshaw Report of the Governor of Alaska on the Alaska Game Law J. F. A. Strong Fifth Annual Report of the New Jersey Audubon Society",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/4072196"
  },
  {
    "Title":"George H. Taylor: From Colorado to the Pinnacle of Black Baseball",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.58809\/unom3575"
  },
  {
    "Title":"Mildred D. Taylor (1943- ): The I Have\/Who Has Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5040\/9798400655692.0038"
  },
  {
    "Title":"Dave Taylor, RoboBlitz, and ProFX",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1201\/9781003534624-13"
  },
  {
    "Title":"Designing a Difference: How to Win the Design\/Build Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W605314048"
  },
  {
    "Title":"Pop culture. Da Disney a Squid Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7114933441"
  },
  {
    "Title":"Ron Taylor: Dr. Baseball",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.59236\/emro.v18i5a6450"
  },
  {
    "Title":"Leader Allocation Strategies in Game-Driven Distributed Formation",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/tcns.2026.3744570"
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

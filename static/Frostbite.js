const papers = { 
 "data": [
  {
    "Title":"Two-Screen Virtual Board Game Didactic for Teaching Wilderness and Environmental Medicine Topics to Emergency Medicine Residents.",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.21980\/J8J343"
  },
  {
    "Title":"Evaluation of Game Engines for Cross-Platform Development of Mobile Serious Games for Health.",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2345396441"
  },
  {
    "Title":"Game Engines and Architecture: A Review of Key Platforms and Comparative Analysis for Novice and Professional Developers",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.55041\/ijsrem61370"
  },
  {
    "Title":"Investigating Simple Object Representations in Model-Free Deep Reinforcement Learning",
    "Citations":11,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.48550\/arxiv.2002.06703"
  },
  {
    "Title":"PENGARUH UNREAL ENGINE DALAM PERKEMBANGAN DUNIA GAME",
    "Citations":8,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.56486\/jeis.vol2no2.226"
  },
  {
    "Title":"Sacred fantasy in Game of Thrones",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/criq.12174"
  },
  {
    "Title":"Evolving hypernetworks for game-playing agents",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1145\/3377929.3389961"
  },
  {
    "Title":"The Drinking Game",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W149108726"
  },
  {
    "Title":"A Ride to Khiva: Travels and Adventures in Central Asia",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/oso\/9780192880505.001.0001"
  },
  {
    "Title":"Convincing Cloud Rendering \u2013 An Implementation of Real-Time Dynamic Volumetric Clouds in Frostbite",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2531356153"
  },
  {
    "Title":"Unreal Limbs: Erin Ball and the Extended Body in Contemporary Circus",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-43298-0_3"
  },
  {
    "Title":"Example Based Procedural Distribution Tool",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W630623903"
  },
  {
    "Title":"Generating Real Time Reflections by Ray Tracing Approximate Geometry",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2537106317"
  },
  {
    "Title":"Automatic LOD selection",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2767585730"
  },
  {
    "Title":"from the field... the bird that sounds like a Jaguar",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2603519891"
  },
  {
    "Title":"\u201dHustle by Day, Risk it all at Night\u201d: The Lighting of Need for Speed Heat in Frostbite",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1145\/3388767.3407314"
  },
  {
    "Title":"Autobiography of Yoshitaka Tanimura",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1021\/acs.jpcb.1c08552"
  },
  {
    "Title":"Rendering the world of mirror's edge\u2122",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1145\/2775280.2775285"
  },
  {
    "Title":"Building the city of glass in mirror's edge\u2122",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1145\/2775280.2775282"
  },
  {
    "Title":"Slush Mountain by B. R. Lie",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.20361\/g2w03v"
  },
  {
    "Title":"Per-face parameterization for Texture Mapping of Geometry in Real-Time",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W359981018"
  },
  {
    "Title":"Ice Hockey (Care of the Young Athlete)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1542\/peo_document551"
  },
  {
    "Title":"Battlefield Teases Expectant Fans With Weird Tweet",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.4642943"
  },
  {
    "Title":"Frozen in: Studying overwintering fish in an Arctic river",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/fshmag\/vuag022"
  },
  {
    "Title":"Knowledge Graphs for CI Failure Prediction Under Data Scarcity",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7165077784"
  },
  {
    "Title":"Simulering av spr\u00f6d fraktur i realtid i datorspel",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7204413454"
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

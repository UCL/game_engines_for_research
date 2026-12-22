const papers = { 
 "data": [
  {
    "Title":"Effects of Cattle Grazing Methods on Ponderosa Pine-Bunchgrass Range in the Pacific Northwest",
    "Citations":66,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.22004\/ag.econ.158102"
  },
  {
    "Title":"USE OF DOGS TO REDUCE DAMAGE BY DEER TO A WHITE PINE PLANTATION",
    "Citations":44,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2550674297"
  },
  {
    "Title":"Swedish Forestry, Forest Pasture Grazing by Livestock, and Game Browsing Pressure Since 1900",
    "Citations":28,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3197\/096734016x14727286515817"
  },
  {
    "Title":"Successional Trends in a Ponderosa Pine\/Bitterbrush Community Related to Grazing by Livestock, Wildlife, and to Fire",
    "Citations":20,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/3897633"
  },
  {
    "Title":"Tree cover limits occupancy of a declining game bird",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1002\/wlb3.01451"
  },
  {
    "Title":"Wildlife Response to Wildfire in a Northern New York Jack Pine Barrens",
    "Citations":13,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3390\/f12060676"
  },
  {
    "Title":"The effect of cattle and big game grazing on a ponderosa pine plantation",
    "Citations":10,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5962\/bhl.title.70564"
  },
  {
    "Title":"Satellite imagery can predict bird species occupancy and inform multispecies management in pine savannas",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/ornithapp\/duaf029"
  },
  {
    "Title":"An ecological survey of the Three-Bar Game Management Unit located near Roosevelt, Arizona",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W789215384"
  },
  {
    "Title":"Birds of the Kluane Game Sanctuary, Yukon Territory, and Adjacent Areas",
    "Citations":7,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5962\/p.343814"
  },
  {
    "Title":"A Low Altitudinal Record of the Sierra Nevada Pine Marten",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/1375821"
  },
  {
    "Title":"Studies on Stereum sanguinolentum in Kenya pine plantations",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1139\/b69-110"
  },
  {
    "Title":"Incineration or pulverization? Evolutionary game model of management of nematode-infected pine wood in China in the carbon neutrality context",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3389\/fenvs.2022.1041357"
  },
  {
    "Title":"WHERE PALM AND PINE ARE BLOWING: CONVICT LABOR IN THE NORTH FLORIDA TURPENTINE INDUSTRY, 1877-1923",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2516818925"
  },
  {
    "Title":"Lithic Scatters and Longleaf Pine: Limited Activity Areas in Pyrogenic Environments",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W816400343"
  },
  {
    "Title":"Caffeic acid: A game changer in pine wood nematode overwintering survival",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/mpp.70018"
  },
  {
    "Title":"Simulating historical disturbance regimes and stand structures in old-forest ponderosa pine\/Douglas-fir forests",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1500898781"
  },
  {
    "Title":"Diversity and Ethnobotanical Importance of Pine Species from Sub-Tropical Forests, Azad Jammu and Kashmir",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.35691\/jbm.0202.0124"
  },
  {
    "Title":"Analyzing the Relationship Between Game Factors and Psychological Pressure During a Penalty Kick",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.47611\/jsrhs.v11i1.2318"
  },
  {
    "Title":"Story Decorated Learning Activity Generation in a Context-Aware Mobile Role Playing Game",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W3199284146"
  },
  {
    "Title":"Large Game Distribution Camera Study at Los Alamos National Laboratory",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2172\/1764164"
  },
  {
    "Title":"The Blame Game in Water Extractivism: Case studies from Chile",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5194\/egusphere-egu25-3127"
  },
  {
    "Title":"SGM-DETR: Semantic-Guided and Feature-Refined Transformer for Pine Wilt Disease Detection in Satellite Imagery",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3390\/plants15131959"
  },
  {
    "Title":"Plant Community Structure and Composition in Uneven-aged Stands of Loblolly-Shortleaf Pine at Four Basal Area Levels",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/sjaf\/19.2.84"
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

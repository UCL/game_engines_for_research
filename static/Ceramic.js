const papers = { 
 "data": [
  {
    "Title":"Study on the suggestibility of visual element in educational game design \u2014 Intellective theme game of ceramic culture taking as an example",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/iccse.2014.6926577"
  },
  {
    "Title":"Enhancing Children\u2019s Cultural Empowerment Through Participatory Game Design Based on Hometown Ceramic Culture",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-35979-8_8"
  },
  {
    "Title":"Oxidation Driven Damage on SiC\/BN\/SiC Ceramic Matrix Composite Aero-Engine Structures: An Iterative Computational Framework",
    "Citations":17,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3390\/ma17123034"
  },
  {
    "Title":"A synthetic high-voltage power line insulator images dataset",
    "Citations":16,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/j.dib.2024.110688"
  },
  {
    "Title":"Long-Term Trends in Prehistoric Fishing and Hunting on Tobago, West Indies",
    "Citations":40,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/25063055"
  },
  {
    "Title":"Translating Laboratory Research of BIOCERAMIC Material, Application on Computer Mouse and Bracelet, to Ameliorate Computer Work-Related Musculoskeletal Disorders",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.4172\/2161-1025.1000122"
  },
  {
    "Title":"COLLECTION OF LATGALIAN CERAMICS IN A VIRTUAL MUSEUM",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.17770\/latg2014.6.1651"
  },
  {
    "Title":"Women playing a man's game : reconstructing ceremonial and ritual history of the Mesoamerican ballgame",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W323561803"
  },
  {
    "Title":"The Brick Sculptures of Peter Lange: Tokens from the Game",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2261957638"
  },
  {
    "Title":"Research and Application of Two-Player Game Model of the Ceramic Pattern Cooperative Design",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/iscid.2009.127"
  },
  {
    "Title":"Game-engine based design system for mass customization",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1201\/9781315198101-21"
  },
  {
    "Title":"Monety ceramiczne - kr\u00f3tko o historii i wyst\u0119powaniu na ziemiach polskich",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2896725768"
  },
  {
    "Title":"A Study on an experiment designed to develop ceramic ornaments in a game-based primary school art class",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2955863834"
  },
  {
    "Title":"Generating Facial Character: A Systematic Method Accumulating Expressive Histories",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1162\/leon_a_02138"
  },
  {
    "Title":"Proceedings of the International Symposium on Methodologies for Intelligent Systems (Poster Session) (7th) held at Trondheim, Norway, on 15-18 June, 1993",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W340074016"
  },
  {
    "Title":"A Taste for Novelty",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4324\/9781003016359-2"
  },
  {
    "Title":"Reduce OPEX and Capex in Refining Process Unit Fired Heaters Using Ceramic Coating Technology",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5006\/mecc2023-19920"
  },
  {
    "Title":"Energy shocks, war, and supply chain reconfiguration: The case of Italy and Spain in ceramic tiles",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.inteco.2026.100764"
  },
  {
    "Title":"Chrono-Pottery : designing a 3D digital restoration puzzle game for engaging with archaeological ceramic heritage",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7242368994"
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

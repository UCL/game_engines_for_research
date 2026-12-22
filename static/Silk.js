const papers = { 
 "data": [
  {
    "Title":"Evaluation of Learning Rate in a Serious Game - Based on Anatolian cultural heritage",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.52842\/conf.ecaade.2021.2.273"
  },
  {
    "Title":"Game Theory\u2010Based Pathway Selection for Fair and Reciprocal Cooperation among Ports along the Maritime Silk Road",
    "Citations":19,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1155\/2019\/2812418"
  },
  {
    "Title":"A Comparison of Online and Offline Measures of Metacognition: Featuring The Silk Road Game",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3122683780"
  },
  {
    "Title":"Develop and Analysis of Educational Board Game  on Cultural Cognition",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.58459\/icce.2023.1400"
  },
  {
    "Title":"Shot-Silk Retina",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1136\/bmj.1.1208.389-a"
  },
  {
    "Title":"Designing and Evaluating a Cultural Heritage Rpg: A Story-Driven Game for Maritime Silk Road Engagement in Museum Contexts",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.2139\/ssrn.5381159"
  },
  {
    "Title":"Pink Silk Dress\/Butterfly",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7110474122"
  },
  {
    "Title":"The great game : the struggle for empire in central Asia",
    "Citations":218,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1488833882"
  },
  {
    "Title":"CPEC & BRI regional game changers: security and geopolitical implications in Pakistan",
    "Citations":19,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/18366503.2025.2480945"
  },
  {
    "Title":"Strategic Narratives of the Past: An Analysis of China\u2019s New Silk Road Communication",
    "Citations":35,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/13600826.2019.1674251"
  },
  {
    "Title":"Pressing Play: Digital Game Techniques and Interactive Art",
    "Citations":8,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1177\/1555412014549806"
  },
  {
    "Title":"Trade strategy with the countries along the Ice Silk Road: a Rabin model-based perspective",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/03088839.2024.2324144"
  },
  {
    "Title":"Central Asia: Geopolitics and \u201cNew Great Game\u201d",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-981-15-5220-5_4"
  },
  {
    "Title":"China\u2019s investment in digital technologies and the Digital Great Game",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/19445571.2020.2151123"
  },
  {
    "Title":"\u201eNEW SILK ROAD\u201d \u2013 CHALLENGES AND PERSPECTIVES",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W4388928265"
  },
  {
    "Title":"New Great Game in Central Asia: The Return of China",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W4297912074"
  },
  {
    "Title":"Study on the Financial Cooperation Prospect of the Northwest Provinces in China under the Silk Road Economic Belt Background",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2393474368"
  },
  {
    "Title":"New Round of the 'Great Game'",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2991100787"
  },
  {
    "Title":"Designing an IoT-based Biorobotic Complex Board Game ",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.58459\/icce.2023.1460"
  },
  {
    "Title":"Kashmir at the Crossroads: Historical Linkages and Geopolitical Shifts along the Silk Road",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.36948\/ijfmr.2025.v07i04.51452"
  },
  {
    "Title":"Finding the Sea Silk: An Underwater Archaeological RPG System for Interactive Maritime Heritage Exploration in Museum Environments",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2139\/ssrn.5861153"
  },
  {
    "Title":"Replication-support data for Navigating History Through Play: Designing an AR-Enhanced Board Game for the Chinese Maritime Silk Road with Emergent Narrative Mechanisms",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.24576211"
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

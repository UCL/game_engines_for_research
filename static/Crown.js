const papers = { 
 "data": [
  {
    "Title":"Visits of Crown Prince Rudolf and Renovations of Vla\u0161im Castle and Game Preserve",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.56112\/psc.2022.1.06"
  },
  {
    "Title":"Foresight in a Game of Leadership",
    "Citations":19,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1038\/s41598-020-57562-1"
  },
  {
    "Title":"Using Mission US: For Crown or Colony? to Develop Historical Empathy and Nurture Ethical Thinking",
    "Citations":15,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4018\/978-1-61520-845-6.ch016"
  },
  {
    "Title":"The Language Game: We Are Physicians, Not Providers",
    "Citations":14,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.amjmed.2021.06.031"
  },
  {
    "Title":"The CROWN Game: An open access phoneme identification task",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.17605\/osf.io\/f3b4c"
  },
  {
    "Title":"Uneasy lies the head that wears a crown",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W13666739"
  },
  {
    "Title":"Can Nintendo get its crown back? : examining the dynamics of the U.S. video game console market",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1491277839"
  },
  {
    "Title":"THEORETICAL FOUNDATIONS OF THE YOUTH@WORK GAME",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.21125\/edulearn.2016.1114"
  },
  {
    "Title":"The Best Baseball Season Ever? A Triple Crown Perspective",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2791481895"
  },
  {
    "Title":"The repertory grid game-based learning: a knowledge engineering technique embedded in RPG game-engine",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1117\/12.2504521"
  },
  {
    "Title":"The Elder Crown A Multi-Agent based Artificial Intelligence",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W33056881"
  },
  {
    "Title":"Win the Crown",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5117\/9789463729611_ch07"
  },
  {
    "Title":"Analysis and Adaptation of the Evolutionary Game of Multi-Subject Behavior Decision-Making in the Prevention and Control of the New Crown Epidemic",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2991\/978-94-6463-256-9_94"
  },
  {
    "Title":"\u201cPharos Night: Crown Pursuit\u201d: An AI-Native Deck-Building and Tactical Arena Game Design Based on Multi-Agent Systems",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/3800965.3834489"
  },
  {
    "Title":"1969 Homecoming Football Game Program",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7223609909"
  },
  {
    "Title":"Henry Neville and English Republican Culture in the Seventeenth Century: Dreaming of Another Game",
    "Citations":39,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.25405\/ncl.34418010"
  },
  {
    "Title":"A Game of Thrones at Human Centromeres II. A new molecular\/evolutionary model",
    "Citations":25,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1101\/731471"
  },
  {
    "Title":"A Checklist of the Plants of Ndumu Game Reserve, North-eastern Zululand",
    "Citations":14,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5962\/p.397053"
  },
  {
    "Title":"Research on the Design of Child-Friendly Landscape Space in Chengdu Crown Community Based on SDG",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.47172\/2965-730x.sdgsreview.v5.n01.pe02262"
  },
  {
    "Title":"Colonization of the Crown: Hunting, Class, and the Creation of Glacier National Park, 1885-1915",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W791313422"
  },
  {
    "Title":"The jewel in British Rail's crown : an account of the closure at Shildon Wagon Works",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1771158032"
  },
  {
    "Title":"Ancient and Medieval: Crown, Household and Parliament in Fifteenth\u2010Century England. By A.R. Myers",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/j.1468-229x.1987.tb01467.x"
  },
  {
    "Title":"Utilization of fodder stands by game in Western Poland",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7113190718"
  },
  {
    "Title":"Effect of different materials on marginal accuracy of crown coping fabricated by a CAD-CAM system",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7220339292"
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

const papers = { 
 "data": [
  {
    "Title":"Design and application of an AI- and AR-enhanced serious game for interactive learning in the Blue Calico Museum in China",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1038\/s41598-026-45304-8"
  },
  {
    "Title":"Fancy dresses described; or, What to wear at fancy balls",
    "Citations":14,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5479\/sil.91783.39088002240836"
  },
  {
    "Title":"Fish Bulletin 122. The Kelp Bass (Paralabrax clathratus) and Its Fishery, 1947\u20131958",
    "Citations":29,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2767408591"
  },
  {
    "Title":"The effects of immersion in virtual reality environment on oral English learning for Chinese university students",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.46690\/elder.2024.01.02"
  },
  {
    "Title":"Fish Bulletin No. 28. Handbook of Common Commercial and Game Fishes of California",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W219226482"
  },
  {
    "Title":"Game-Based Learning in Language Education: A Review of Empirical Studies from 2009 to 2018",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7218246099"
  },
  {
    "Title":"Piggery and Predictability: An Exploration of the Hog in Football\u2019s Limelight",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5204\/mcj.291"
  },
  {
    "Title":"\u0393\u03b5\u03ce\u03c1\u03b3\u03b9\u03bf\u03c2 \u039a\u03bf\u03c1\u03ad\u03c3\u03c3\u03b9\u03bf\u03c2 (1570 ci - 1659\/60)",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.12681\/eadd\/14239"
  },
  {
    "Title":"Scenes from a dancer's life, part one: 1910\u20131919",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/01472529208569101"
  },
  {
    "Title":"Flakes, Breaks and the First Americans",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/3971545"
  },
  {
    "Title":"Economic Development in Early Modern France: The Privilege of Liberty, 1650\u20131820. By Jeff Horn. Cambridge Studies in Economic History. Edited by Paul Johnson et al.Cambridge: Cambridge University Press, 2015. Pp. viii+320. $105.00 (cloth); $84.00 (Adobe eBook reader).",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1086\/690163"
  },
  {
    "Title":"Marvelous Mini in Arizona",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2609411771"
  },
  {
    "Title":"Digital Gaming and L2 English among Swedish Youths",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W270476689"
  },
  {
    "Title":"Proverbs.",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4324\/9781003368397-13"
  },
  {
    "Title":"Artificial Intelligence for the Calico Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7135652464"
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

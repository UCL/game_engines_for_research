const papers = { 
 "data": [
  {
    "Title":"THE MAMMALS OF PARACOU, FRENCH GUIANA: A NEOTROPICAL LOWLAND RAINFOREST FAUNA PART 2. NONVOLANT SPECIES",
    "Citations":320,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1206\/0003-0090(2001)263<0003:tmopfg>2.0.co;2"
  },
  {
    "Title":"Bushmeat and the Fate of Trees with Seeds Dispersed by Large Primates in a Lowland Rain Forest in Western Amazonia",
    "Citations":204,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/j.1744-7429.2007.00276.x"
  },
  {
    "Title":"Whose Time Is It? The Pluralization of Time and the Global Condition, 1870s\u20131940s",
    "Citations":78,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/ahr\/118.5.1376"
  },
  {
    "Title":"Cock fighting all over the world",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5962\/bhl.title.139725"
  },
  {
    "Title":"The do\u2010it\u2010yourself movement as a source of innovation in biotechnology \u2013 and much more",
    "Citations":24,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/1751-7915.12715"
  },
  {
    "Title":"Toxoplasma gondii Antibodies in Wild White-Lipped Peccary (Tayassu pecari) From Peru",
    "Citations":14,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1645\/ge-2583.1"
  },
  {
    "Title":"Rugby revealed : reaching your rugby potential : featuring advice from over 100 of the world's top players and coaches",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2397952323"
  },
  {
    "Title":"Nga Taonga Takaro: The Growth of Cultural Sports in Our Society",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W417402819"
  },
  {
    "Title":"The Influence of the No Manu Foam Game on the Cooperation Skills of Group B Children",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.33369\/jpp.v5i2.36381"
  },
  {
    "Title":"Summer-fall movements migrations seasonal ranges and habitat selection of the Middle Fork elk herd",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2460899782"
  },
  {
    "Title":"A critical edition of the full text of Heinrich von Beringen's \"Schachbuch\" with introduction, notes and appendices",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2604585643"
  },
  {
    "Title":"A Study on GST in India",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2994147523"
  },
  {
    "Title":"Notes and News",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1017\/s0030605300006608"
  },
  {
    "Title":"Journal of Diabetes NEWS",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/1753-0407.12109"
  },
  {
    "Title":"Codzienno\u015b\u0107 rozszczelniona. O \"Codziennej walce\" Manu Larceneta",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.21697\/zk.2023.10.05"
  },
  {
    "Title":"Research on Real-Time Safey Risk Evaluation and Prediction of Power Battery for Electric Passenger Vehicles Based on Multidimen-Sional Feature Fusion",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2139\/ssrn.5236407"
  },
  {
    "Title":"KA KOR\u012a TE HENUA - Metaverse Heritage Game Alpha Demo (v.1.0)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.17866\/rd.salford.30490685"
  },
  {
    "Title":"ReWilding AI: The radical mattering of narrative ecologies via immersive and distributed intelligence",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7160672462"
  },
  {
    "Title":"ReWilding AI : Weather spores",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7160684809"
  },
  {
    "Title":"KA KOR\u012a TE HENUA - The Animacy of Play: Hoa Hakananai\u2019a as a Case Study in Relational Gameplay. Paper presented at Humanizing 3D Digital Heritage: Premises, Practices, and Participation. Adelaide University. 30 September 2026 (virtual, online)",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.17866\/rd.salford.34046445"
  },
  {
    "Title":"The Ring of the Rowel: San Antonio Spurs Docuseries (2023)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5406\/21558450.53.3.12"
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

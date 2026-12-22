const papers = { 
 "data": [
  {
    "Title":"Implementa\u00e7\u00e3o do Jogo Torre de Han\u00f3i como Estrat\u00e9gia de Aprendizagem de Pilha",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5753\/cbie.sbie.2016.1311"
  },
  {
    "Title":"Game programming using the Allegro libraries",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1492882724"
  },
  {
    "Title":"GAME DOMINO JARINGAN MENGGUNAKAN DEV C",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2611835561"
  },
  {
    "Title":"Isometrick\u00e1 strategick\u00e1 hra Citadel",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2941144335"
  },
  {
    "Title":"A Brief Analysis of Brahms Violin Concerto in D Major, Op.77",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.32629\/asc.v4i2.1459"
  },
  {
    "Title":"Concert recording 1998-03-06",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7209231585"
  },
  {
    "Title":"The Appeal of the Mystery",
    "Citations":32,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/j.1540-6245.2011.01470.x"
  },
  {
    "Title":"ANALISIS TEKNIK DALAM LAGU ROMANCE DE AMOUR PADA INSTRUMEN GITAR KLASIK",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7220128268"
  },
  {
    "Title":"Leonardo Gallery: Experiments in Art, Access and Technology",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1162\/leon_a_02503"
  },
  {
    "Title":"Tinjauan Permainan Kesenian Irama Minang (KIM) Sebagai Budaya Masyarakat Minangkabau",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.24036\/js.v13i1.127249"
  },
  {
    "Title":"Dallapiccola\u2019s Ulisse in Frankfurt",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/oq\/kbad006"
  },
  {
    "Title":"On the intermediality of the Lesya Ukrainka essay \"Loud strings\"",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.26565\/2227-1864-2021-89-03"
  },
  {
    "Title":"INTERNATIONAL HEARING SOCIETY CONVENTION PREVIEW: \u2018Innovate like Edison\u2019 at IHS",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1097\/01.hj.0000405465.16012.45"
  },
  {
    "Title":"The birth of a style--the three markets",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2336425592"
  },
  {
    "Title":"Effects of rest on learning processes",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.euroneuro.2017.12.099"
  },
  {
    "Title":"100 animated feature films",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5860\/choice.49-0172"
  },
  {
    "Title":"Jeff Morris: Hearing Voices",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1162\/comj_r_00574"
  },
  {
    "Title":"Taking the Reins: Emergence of the Director-Choreographer",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/oso\/9780190631093.003.0006"
  },
  {
    "Title":"Compositional Influences",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4324\/9781315299839-6"
  },
  {
    "Title":"Review",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5325\/eugeoneirevi.39.2.0324"
  },
  {
    "Title":"La Bocce Vita",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5406\/2327753x.41.1.23"
  },
  {
    "Title":"CHU WANGHUA\u2019S PIANO CONCERTO \u201cMY HOMELAND\u201d: SPECIFIC REFRACTION OF THE IMMANENT PROPERTIES OF THE GENRE",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.36871\/hon.202401107"
  },
  {
    "Title":"\u00b5VR Forum",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7132264672"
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

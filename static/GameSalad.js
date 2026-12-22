const papers = { 
 "data": [
  {
    "Title":"Mobile App Development to Increase Student Engagement and Problem Solving Skills",
    "Citations":63,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W798171134"
  },
  {
    "Title":"Educational Math Game for Stimulation of Children with Dyscalculia",
    "Citations":19,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-319-73450-7_58"
  },
  {
    "Title":"Pengembangan Game Android Berbantuan Software Gamesalad untuk Siswa SMP Materi Perbandingan",
    "Citations":10,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.30736\/vj.v1i2.131"
  },
  {
    "Title":"An educational game for learning wind and gravity theory on iOS: Drop donuts",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/jcsse.2011.5930152"
  },
  {
    "Title":"A Efetividade das Estrat\u00e9gias de Advergaming: um Estudo Experimental comparando Advergames e In-game Advertisings",
    "Citations":8,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5585\/remark.v17i2.3534"
  },
  {
    "Title":"Use of digital game creation tools in computer assisted language learning",
    "Citations":7,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4324\/9781003240075-3"
  },
  {
    "Title":"Perancangan dan Pengembangan Permainan Jelajah Indonesia Berbasis iOS Menggunakan GameSalad",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.14710\/jtsiskom.3.1.2015.26-35"
  },
  {
    "Title":"Learn GameSalad for iOS: Game Development for iPhone, iPad, and HTML5",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-1-4302-4357-1"
  },
  {
    "Title":"Why and How Do Members Provide Help For Others Within Online Communities?",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.54337\/nlc.v10.8896"
  },
  {
    "Title":"Pembuatan Permainan Lompat Karung Berbasis iOS Menggunakan GameSalad",
    "Citations":4,
    "Game Engine - Actual":"GameSalad",
    "Link":"https:\/\/doi.org\/10.14710\/jtsiskom.4.2.2016.414-424"
  },
  {
    "Title":"Perancangan Permainan Gelembung Huruf (Tokoh Wayang) Berbasis Sistem Operasi iOS Menggunakan Gamesalad",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.14710\/jtsiskom.2.1.2014.1-10"
  },
  {
    "Title":"Helping as Participation in an Open Online Community: An Exploratory Study",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.13140\/rg.2.1.1558.6165"
  },
  {
    "Title":"The official GameSalad guide to game development",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W637350670"
  },
  {
    "Title":"A tecnologia no aux\u00edlia \u00e0 inser\u00e7\u00e3o dos temas tranversais aos conte\u00fados das disciplinas do Ensino Fundamental: Uma experi\u00eancia na Regi\u00e3o Norte",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5753\/cbie.wcbie.2015.703"
  },
  {
    "Title":"Use of digital game creation tools in computer assisted language learning: A systematic literature review",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7241568524"
  },
  {
    "Title":"A Study of the Game Application development through usability assessment of a Game engine on domestic and international - Focusing on the development process using the Gamesalad engine -",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.17280\/jdd.2015.15.1.066"
  },
  {
    "Title":"Using Game Development to Engage Students in Science and Technology",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2571197214"
  },
  {
    "Title":"Your First Game from Scratch: The Pong Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-1-4302-4357-1_2"
  },
  {
    "Title":"Interactive English Vocabulary Mobile Games for Uitm Pre-Diploma Students",
    "Citations":0,
    "Game Engine - Actual":"GameSalad",
    "Link":"https:\/\/doi.org\/10.24191\/jcrinn.v3i2.92"
  },
  {
    "Title":"Finishing Pong: Scoring and Game Interaction",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-1-4302-4357-1_3"
  },
  {
    "Title":"Device Internal Clock and Cyclic Movement: Non-Game Apps",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-1-4302-4357-1_10"
  },
  {
    "Title":"Comparative Analysis of GameSalad and GameMaker",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7110600976"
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

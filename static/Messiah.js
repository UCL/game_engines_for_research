const papers = { 
 "data": [
  {
    "Title":"Walter Benjamin's Philosophy of History",
    "Citations":115,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1177\/0090591784012003005"
  },
  {
    "Title":"Dis-Enclosure: The Deconstruction of Christianity",
    "Citations":40,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W593262923"
  },
  {
    "Title":"\u201cTo condemn the Revolution is to condemn Christ\u201d: Radicalization, Moral Redemption, and the Sacrifice of Civil Society in Cuba, 1960",
    "Citations":15,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1215\/00182168-2008-045"
  },
  {
    "Title":"Cyborg Selves in Battlestar Galactica and Star Trek: The Next Generation: Genre, Hybridity, Identity",
    "Citations":8,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/jpcu.12355"
  },
  {
    "Title":"After the Messianic Idea",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/acprof:oso\/9780190255022.003.0001"
  },
  {
    "Title":"America\u2019s Digital Messiah(s) of Detroit: Become Human (2018)",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.17951\/nh.2019.4.158-172"
  },
  {
    "Title":"The Death of Christianity",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1215\/08879982-1729845"
  },
  {
    "Title":"Sarah and the Samovar",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/41206150"
  },
  {
    "Title":"\u904a\u6232\u8207\u5716\uff08\u5f62\uff09\u50cf\uff1a\u9ad8\u9054\u7f8e\u300a\u771f\u7406\u8207\u65b9\u6cd5\u300b\u4e4b\u85dd\u8853\u8a6e\u91cb\u5e95\u8a6e\u91cb",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.6840\/cycu.2014.00379"
  },
  {
    "Title":"Dark Messiah of Might & Magic (Prima Official Game Guide)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2268195502"
  },
  {
    "Title":"Revisiting Gabriel Knight. Troubled Hero and Unknowing Servant of the King of Kings",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.11588\/rel.2015.0.18516"
  },
  {
    "Title":"Introduction: Solidarity and Utopia",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5325\/utopianstudies.29.2.0127"
  },
  {
    "Title":"An Arresting Portrayal: Marco Cianfanelli's Release at the Nelson Mandela Capture Site",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1162\/afar_a_00433"
  },
  {
    "Title":"Conceptualising sustainable neighbourhoods through collaborative placemaking",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2953093909"
  },
  {
    "Title":"Children of \u201cToxic Parents\u201d: An Attempt of Interpretation of \u201cThe Unconsoled\u201d by Kazuo Ishiguro",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.17951\/en.2021.6.281-301"
  },
  {
    "Title":"David Reubeni and Early Islam?",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2139\/ssrn.3498149"
  },
  {
    "Title":"Book Reviews",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/j.0022-3840.1977.1101_128.x"
  },
  {
    "Title":"Vers un nouveau comparatisme",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7202015773"
  },
  {
    "Title":"Representation of Sectarian Thinking and Power in Far Cry 5",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7221579081"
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

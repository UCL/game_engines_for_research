const papers = { 
 "data": [
  {
    "Title":"High Times 1(4) November 1971",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2551512620"
  },
  {
    "Title":"HUBUNGAN ANTARA LAMA DUDUK DENGAN SINDROMA PIRIFORMIS PADA PEMAIN GAME ONLINE DI GAME CENTER GO-KOOL DENPASAR",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1892982129"
  },
  {
    "Title":"American Proper Noun Reference: The Humorous Naming of Persons, Places, and Things",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1179\/nam.1982.30.3.171"
  },
  {
    "Title":"The Relationship Between Caffeine and Short-Term Memory",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2784441188"
  },
  {
    "Title":"Marketing and HR Innovation in Business",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2186852301"
  },
  {
    "Title":"The Inevitability of Conformity: Ideology in Tom Wolfe's The Electric Kool-Aid Acid Test",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2614256643"
  },
  {
    "Title":"Psychedelic Citizenship and Re-Enchantment: Affective Aesthetics as Political Instantiation",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-15318-2_6"
  },
  {
    "Title":"Black Picket Fence",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.59236\/emro.v5i3a1775"
  },
  {
    "Title":"Author response: Sex differences in learning from exploration",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7554\/elife.69748.sa2"
  },
  {
    "Title":"Editor's evaluation: Sex differences in learning from exploration",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7554\/elife.69748.sa0"
  },
  {
    "Title":"Decision letter: Sex differences in learning from exploration",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7554\/elife.69748.sa1"
  },
  {
    "Title":"Title not found",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5403\/oregonhistq.115.3.0454"
  },
  {
    "Title":"Author response: Effects of dopamine D2\/3 and opioid receptor antagonism on the trade-off between model-based and model-free behaviour in healthy volunteers",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7554\/elife.79661.sa2"
  },
  {
    "Title":"Editor's evaluation: Effects of dopamine D2\/3 and opioid receptor antagonism on the trade-off between model-based and model-free behaviour in healthy volunteers",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7554\/elife.79661.sa0"
  },
  {
    "Title":"Decision letter: Effects of dopamine D2\/3 and opioid receptor antagonism on the trade-off between model-based and model-free behaviour in healthy volunteers",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7554\/elife.79661.sa1"
  },
  {
    "Title":"Viper on the Hearth 's Unfinished Business: Anti-Mormonism and Mormon Studies",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5406\/24736031.49.1.08"
  },
  {
    "Title":"The Cost of Cognitive Control: Decision-Making and Cooperation Dynamics",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.17605\/osf.io\/2htv5"
  },
  {
    "Title":"Leaving and moving on from the corporatized workplace: An emotional and feminist economic geography of tension and conflict at work",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7235820818"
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

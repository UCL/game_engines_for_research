const papers = { 
 "data": [
  {
    "Title":"Jargon alert: Zero-sum game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1483476627"
  },
  {
    "Title":"Dust Might (Video Game)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7127227281"
  },
  {
    "Title":"Integrated modelling for mapping spatial sources of dust in central Asia - An important dust source in the global atmospheric system",
    "Citations":53,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.apr.2021.101173"
  },
  {
    "Title":"An unprecedented fall drought drives Dust Bowl\u2013like losses associated with La Ni\u00f1a events in US wheat production",
    "Citations":21,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1126\/sciadv.ado6864"
  },
  {
    "Title":"Dust and bullets: Stable isotopes and GPS tracking disentangle lead sources for a large avian scavenger",
    "Citations":43,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.envpol.2020.115022"
  },
  {
    "Title":"Resolution of Internal conflicts for conservation of the Hour Al-Azim wetland using AHP-SWOT and game theory approach",
    "Citations":32,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.landusepol.2021.105495"
  },
  {
    "Title":"Applying cooperative game theory to develop water management strategies for the restoration of Hour Al-Azim wetland",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/s10661-025-14156-6"
  },
  {
    "Title":"A Serious Game for Training Balance Control over Different Types of Soil",
    "Citations":15,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-642-33687-4_3"
  },
  {
    "Title":"Smart terrain causality chains for adventure-game puzzle generation",
    "Citations":14,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/cig.2012.6374173"
  },
  {
    "Title":"Design and Implementation of a Serious Game to Make Construction Workers Aware of Exposure to Silica Dust in the Workplace",
    "Citations":12,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-61814-8_7"
  },
  {
    "Title":"How Central Asia Was Won: A Revival of the Great Game",
    "Citations":10,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2737382086"
  },
  {
    "Title":"Exploring Mars: An Immersive Survival Game for Planetary Education",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.34190\/ecgbl.18.1.3104"
  },
  {
    "Title":"Distributed, Low-Cost, Non-Expert Fine Dust Sensing with Smartphones",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5445\/ir\/1000092736"
  },
  {
    "Title":"A GAME THEORY APPROACH TO SALINIZATION PROBLEM OF THE ARAL SEA BASIN",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.15666\/aeer\/0904_399410"
  },
  {
    "Title":"Black baseball's national showcase: the East-West All-Star Game, 1933-1953",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5860\/choice.40-0978"
  },
  {
    "Title":"Game pengenalan sifat wajib Allah menggunakan metode Fuzzy Decision Tree",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2740334231"
  },
  {
    "Title":"Monster Cleaner: a serious game to learn cleaning",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.29007\/d9rm"
  },
  {
    "Title":"Acquired Savant: Brain\u2011Immune Reset, Game\u2011Primed Plasticity, and External Bio\u2011Topo Cues",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.17545686"
  },
  {
    "Title":"Penerapan Fuzzy State Machine Untuk Menentukan Quest Dialog Pada Game Visual Novel Light Of The Dust",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/doi.org\/10.62411\/tcv.v3i2.3249"
  },
  {
    "Title":"Expression of Concern: How to optimize dust pollution control in opencast coal mines: Analysis of a joint social regulation model based on evolutionary game theory",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1371\/journal.pone.0360866"
  },
  {
    "Title":"Spaceborne hybrid 1D-CNN deep stacking GeoAI for aeolian dust emission dynamics and regional atmospheric transport",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.asr.2026.12.023"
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

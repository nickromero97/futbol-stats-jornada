// Función para cargar un CSV y convertirlo en tabla
async function loadCSV(url, containerId) {
  const response = await fetch(url);
  const data = await response.text();

  const rows = data.trim().split("\n");
  const headers = rows[0].split(",");
  const values = rows.slice(1);

  let table = `<table class="min-w-full border text-sm">
    <thead class="bg-gray-200">
      <tr>
        ${headers.map(h => `<th class="border px-3 py-2">${h}</th>`).join("")}
      </tr>
    </thead>
    <tbody>
  `;

  values.forEach(row => {
    const cols = row.split(",");
    table += `
      <tr class="hover:bg-gray-100">
        ${cols.map(col => `<td class="border px-3 py-2 text-center">${col}</td>`).join("")}
      </tr>
    `;
  });

  table += "</tbody></table>";

  document.getElementById(containerId).innerHTML = table;
}

// Cargar datos de LaLiga
loadCSV("data/laliga.csv", "laliga-table");
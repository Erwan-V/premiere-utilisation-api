const button = document.getElementById("téléchargement");
const input = document.getElementById("fichierCSV");
const canvas = document.getElementById("graphique");
const select = document.getElementById("chartType");

let chart; // variable globale pour le graphique
let chartData = {
  labels: [],
  datasets: [],
};

// ouvrir l'input CSV
button.addEventListener("click", () => {
  input.click();
});

// lecture du fichier CSV
input.addEventListener("change", () => {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const text = event.target.result;
    const rows = text.trim().split("\n");
    const headers = rows[0].split(","); // récupérer les noms de colonnes
    const labels = [];
    const datasets = [];

    // Créer un dataset pour chaque colonne sauf la première
    headers.slice(1).forEach((header) => {
      datasets.push({
        label: header,
        data: [],
        backgroundColor: [], // on mettra des couleurs plus bas
      });
    });

    // Remplir les labels et les datasets
    rows.slice(1).forEach((row) => {
      const values = row.split(",");
      labels.push(values[0]); // première colonne = labels

      values.slice(1).forEach((val, i) => {
        datasets[i].data.push(Number(val));
        datasets[i].backgroundColor.push(randomColor()); // couleur aléatoire par valeur
      });
    });

    chartData = { labels, datasets };

    // créer le graphique avec le type sélectionné
    createChart(select.value);
  };

  reader.readAsText(file);
});

// changer le type de graphique quand on change le select
select.addEventListener("change", () => {
  if (chartData.labels.length === 0) return; // pas de données encore
  createChart(select.value);
});

// fonction pour créer/détruire le graphique
function createChart(type) {
  const ctx = canvas.getContext("2d");
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: type,
    data: chartData,
    options: {
      responsive: false,
      scales:
        type === "bar" || type === "line" ? { y: { beginAtZero: true } } : {},
    },
  });
}

// fonction pour générer une couleur aléatoire
function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgba(${r}, ${g}, ${b}, 0.6)`;
}
    
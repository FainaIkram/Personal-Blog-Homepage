const POSTS = [
  {
    id: 1,
    title: "Intro to JS",
    cat: "Tech",
    desc: "Basics of JS",
    date: "2025-03-01",
    img: "Images/js.webp",
  },
  {
    id: 2,
    title: "Travel to Skardu",
    cat: "Travel",
    desc: "Beautiful valleys",
    date: "2024-11-04",
    img: "Images/skardu.avif",
  },
  {
    id: 3,
    title: "Python for GIS",
    cat: "Tech",
    desc: "Use Python in GIS",
    date: "2025-01-22",
    img: "Images/python.webp",
  },
  {
    id: 4,
    title: "Best Recipes",
    cat: "Food",
    desc: "Easy meals",
    date: "2024-07-19",
    img: "Images/recipe.avif",
  },
  {
    id: 5,
    title: "Camping Tips",
    cat: "Travel",
    desc: "What to pack",
    date: "2024-09-12",
    img: "Images/camping.avif",
  },
  {
    id: 6,
    title: "Advanced CSS",
    cat: "Tech",
    desc: "Layout tricks",
    date: "2025-02-14",
    img: "Images/css.jpg",
  },
  {
    id: 7,
    title: "Exploring Hunza",
    cat: "Travel",
    desc: "Mountains and culture",
    date: "2024-10-18",
    img: "Images/hunza.avif",
  },
  {
    id: 8,
    title: "Street Food Guide",
    cat: "Food",
    desc: "Local flavors to try",
    date: "2025-01-05",
    img: "Images/street-food.webp",
  },
  {
    id: 9,
    title: "Healthy Smoothies",
    cat: "Food",
    desc: "Quick and nutritious drinks",
    date: "2025-02-22",
    img: "Images/smoothies.avif",
  },
  {
    id: 10,
    title: "Machine Learning Basics",
    cat: "Tech",
    desc: "Getting started with ML",
    date: "2025-03-10",
    img: "Images/ml.avif",
  },
  {
    id: 11,
    title: "Backpacking in Fairy Meadows",
    cat: "Travel",
    desc: "A trekker's paradise",
    date: "2024-08-25",
    img: "Images/fairy.avif",
  },
  {
    id: 12,
    title: "Traditional Desserts",
    cat: "Food",
    desc: "Sweet treats to try",
    date: "2025-02-28",
    img: "Images/dessert.avif",
  },
];

const perPage = 6;

let page = 1;
let filtered = POSTS.slice();

const postsEl = document.getElementById("posts");
const catEl = document.getElementById("category");
const searchEl = document.getElementById("search");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const pageInfo = document.getElementById("pageInfo");

function initCategories() {
  const cats = Array.from(new Set(POSTS.map((p) => p.cat)));
  cats.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    catEl.appendChild(opt);
  });
}
function render() {
  const start = (page - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);

  postsEl.innerHTML =
    pageItems
      .map(
        (p) => `
    <article class="card ${p.cat.toLowerCase()}">

      <img src="${p.img}" alt="${
          p.title
        }" style="width:100%;height:160px;object-fit:cover;border-radius:6px 6px 0 0;">
      <div class="content">
        <h3>${p.title}</h3>
        <small>${p.date} • ${p.cat}</small>
        <p>${p.desc}</p>
      </div>
    </article>
  `
      )
      .join("") || "<p>No posts.</p>";

  pageInfo.textContent = `Page ${page} of ${Math.max(
    1,
    Math.ceil(filtered.length / perPage)
  )}`;
}

function applyFilters() {
  const cat = catEl.value;
  const q = searchEl.value.trim().toLowerCase();
  filtered = POSTS.filter((p) => {
    return (
      (cat === "all" || p.cat === cat) &&
      (!q || p.title.toLowerCase().includes(q))
    );
  });
  page = 1;
  render();
}

initCategories();
applyFilters();

catEl.addEventListener("change", applyFilters);
searchEl.addEventListener("input", () => {
  page = 1;
  applyFilters();
});
prevBtn.addEventListener("click", () => {
  if (page > 1) {
    page--;
    render();
  }
});
nextBtn.addEventListener("click", () => {
  if (page * perPage < filtered.length) {
    page++;
    render();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

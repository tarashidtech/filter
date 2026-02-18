
const container = document.querySelector("#product-container");

function parseNumber(str){
  // Extract numeric value from strings like "Up to 64 GB" or "$1,249.99"
  if(!str) return 0;
  const num = str.match(/[\d,.]+/);
  return num ? parseFloat(num[0].replace(/,/g,'')) : 0;
}

// Function to render products
function renderProducts(list){
  container.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <div class="badge">In Stock</div>
      <div class="image-gallery">
        <img src="${p.images[0]}" class="main-img">
        <div class="thumbnails">
          ${p.images.map((img, i) => `<img src="${img}" class="${i===0?"active":""}">`).join("")}
        </div>
      </div>
      <h2 class="product-title">${p.title}</h2>
      <p class="product-rating">⭐ ${p.rating}</p>
      <p class="product-price">Starting at <span>${p.price}</span></p>
      <ul class="product-features">
        ${p.features.map(f => `<li>${f}</li>`).join("")}
      </ul>
      <div class="specs">
        <p><strong>Processor:</strong> ${p.specs.processor}</p>
        <p><strong>OS:</strong> ${p.specs.os}</p>
        <p><strong>Graphics:</strong> ${p.specs.graphics}</p>
        <p><strong>RAM:</strong> ${p.specs.ram}</p>
        <p><strong>Storage:</strong> ${p.specs.storage}</p>
        <p><strong>Display:</strong> ${p.specs.display}</p>
      </div>
      <div class="colors">
         ${p.colors.map((c,i) => `
           <span class="color ${c.replace(/\s+/g,'-').toLowerCase()} ${i===0?"selected":""}" data-color="${c}"></span>
         `).join("")}
     </div>

         

      <button class="buy-btn">Add to cart</button>
    `;

    container.appendChild(card);

    // Thumbnail click
    const mainImg = card.querySelector(".main-img");
    const thumbs = card.querySelectorAll(".thumbnails img");
    thumbs.forEach(thumb => {
      thumb.addEventListener("click", () => {
        mainImg.src = thumb.src;
        thumbs.forEach(t => t.classList.remove("active"));
        thumb.classList.add("active");
      });
    });

    // انتخاب رنگ
const colors = card.querySelectorAll(".color");
colors.forEach(c => {
  c.addEventListener("click", () => {
    // همه را غیر فعال کن
    colors.forEach(col => col.classList.remove("selected"));

    // رنگ انتخاب شده را فعال کن
    c.classList.add("selected");

    // اسم رنگ را درست بگیر (با dash و lowercase)
    let selectedColor = c.dataset.color;
    console.log("Selected color:", selectedColor);
  });
});


  });
}

// Initial render
renderProducts(products);

// Filter functionality
const priceFilter = document.querySelector("#price-filter");
const ramFilter = document.querySelector("#ram-filter");
const processorFilter = document.querySelector("#processor-filter");
const storageFilter = document.querySelector("#storage-filter");
const colorFilter = document.querySelector("#color-filter");

function applyFilters(){
  let filtered = products.filter(p=>{
    let pass = true;

    // Price filter
    const priceNum = parseNumber(p.price);
    const priceVal = priceFilter.value;
    if(priceVal){
      const [min,max] = priceVal.split('-').map(Number);
      if(max) pass = pass && priceNum >= min && priceNum <= max;
      else pass = pass && priceNum >= min;
    }

    // RAM filter
    const ramNum = parseNumber(p.specs.ram);
    if(ramFilter.value) pass = pass && ramNum == parseInt(ramFilter.value);

    // Processor filter
    if(processorFilter.value) pass = pass && p.specs.processor.toLowerCase().includes(processorFilter.value.toLowerCase());

    // Storage filter
    const storageNum = parseNumber(p.specs.storage);
    if(storageFilter.value) pass = pass && storageNum == parseInt(storageFilter.value);

    // Color filter    
    if(colorFilter.value) {
      pass = pass && p.colors.map(c=>c.replace(/\s+/g,'-').toLowerCase()).includes(colorFilter.value.toLowerCase());
    }

    return pass;
  });

  renderProducts(filtered);
}

priceFilter.addEventListener("change", applyFilters);
ramFilter.addEventListener("change", applyFilters);
processorFilter.addEventListener("change", applyFilters);
storageFilter.addEventListener("change", applyFilters);
colorFilter.addEventListener("change", applyFilters);

// دکمه نمایش جدول کامل
const showTableBtn = document.querySelector("#show-table-btn");

showTableBtn.addEventListener("click", () => {
  const tableWin = window.open("", "_blank");
  tableWin.document.write("<html><head><title>All Products Table</title>");
  tableWin.document.write("<style>");
  tableWin.document.write(`
    body { font-family: Arial, sans-serif; padding: 20px; }
    h2 { margin-bottom: 20px; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
    th { background: #f4f4f4; }
    tr:nth-child(even) { background: #fafafa; }
  `);
  tableWin.document.write("</style></head><body>");
  tableWin.document.write("<h2>All Laptops (Full Specifications)</h2>");

  tableWin.document.write("<table>");
  tableWin.document.write(`
    <tr>
      <th>Title</th>
      <th>Price</th>
      <th>Rating</th>
      <th>Processor</th>
      <th>OS</th>
      <th>Graphics</th>
      <th>RAM</th>
      <th>Storage</th>
      <th>Display</th>
      <th>Colors</th>
    </tr>
  `);

  products.forEach(p => {
    tableWin.document.write(`
      <tr>
        <td>${p.title}</td>
        <td>${p.price}</td>
        <td>${p.rating}</td>
        <td>${p.specs.processor}</td>
        <td>${p.specs.os}</td>
        <td>${p.specs.graphics}</td>
        <td>${p.specs.ram}</td>
        <td>${p.specs.storage}</td>
        <td>${p.specs.display}</td>
        <td>${p.colors.join(", ")}</td>
      </tr>
    `);
  });

  tableWin.document.write("</table>");
  tableWin.document.write("</body></html>");
  tableWin.document.close();
});

const tbody = document.querySelector("#products-table tbody");

    products.forEach(p => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${p.title}</td>
        <td>${p.price}</td>
        <td>${p.specs.processor}</td>
        <td>${p.specs.ram}</td>
        <td>${p.specs.storage}</td>
        <td>${p.specs.graphics}</td>
        <td>${p.specs.display}</td>
        <td>${p.colors.join(", ")}</td>
      `;
      tbody.appendChild(tr);
    });
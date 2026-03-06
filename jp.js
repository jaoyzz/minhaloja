const products = [
 


  {
    name: "SWAVVY Jaqueta Masculina",
    price: 166.90,
    sold: 15000,
    discount: 67,
    image: "jaqueta.jpg",
    link: "https://api-shein.shein.com/h5/sharejump/appjump?link=lt1CNxF7l0e_8",
    category: "sold"
  },
  {
    name: "ROMWE MEN Shorts Jeans",
    price: 208.95,
    sold: 15000,
    discount: 67,
    image: "shorts.jpg",
    link: "https://api-shein.shein.com/h5/sharejump/appjump?link=lt1CtU3X0Jh_8",
    category: "sold"
  },
  {
    name: "Macacão Denim Vintage",
    price: 176.79,
    sold: 15000,
    discount: 67,
    image: "macacao.jpg",
    link: "https://api-shein.shein.com/h5/sharejump/appjump?link=lt1CLawmEh_8",
    category: "sold"
  },
  {
    name: "Jaqueta Xadrez Casual",
    price: 134.32,
    sold: 10000,
    discount: 65,
    image: "xadrez.jpg",
    link: "https://api-shein.shein.com/h5/sharejump/appjump?link=lt1T8gYijzE_8",
    category: "popular"
  },
  {
    name: "Camiseta Estampa Coração",
    price: 75.95,
    sold: 10000,
    discount: 65,
    image: "coracao.jpg",
    link: "https://api-shein.shein.com/h5/sharejump/appjump?link=lt1TCLdzNcT_8",
    category: "popular"
  },
  {
    name: "Camiseta Básica Masculina",
    price: 37.12,
    sold: 10000,
    discount: 65,
    image: "camiseta-basica.jpg",
    link: "https://api-shein.shein.com/h5/sharejump/appjump?link=lt1TjXXXd4k_8",
    category: "popular"
  },
  {
    name: "Camiseta Vintage Boxy",
    price: 67.16,
    sold: 10000,
    discount: 65,
    image: "camiseta-boxy.jpg",
    link: "https://api-shein.shein.com/h5/sharejump/appjump?link=lt1TjXXXd4k_8",
    category: "popular"
  },
  {
    name: "Jersey Oversized Retrô",
    price: 59.47,
    sold: 10000,
    discount: 65,
    image: "jersey.jpg",
    link: "https://api-shein.shein.com/h5/sharejump/appjump?link=lt1TjXXXd4k_8",
    category: "popular"
  },
  {
    name: "Calça Jeans Larga Preta",
    price: 205.56,
    sold: 10000,
    discount: 65,
    image: "calca-jeans.jpg",
    link: "https://api-shein.shein.com/h5/sharejump/appjump?link=lt1Ty2hyrrV_8",
    category: "popular"
  },

  {
    name: "Tênis Asics Gel Kayano 14 Obsidian Grey Cement Grey",
    price: 799.90,
    sold: 10000,
    discount: 35,
    image: "asics.jpg",
    link: "https://www.princeconcept.com.br/tenis-asics-gel-kayano/tenis-asics-gel-kayano-14-obsidian-grey-cement-grey?srsltid=AfmBOoqqowLD4S7s74JugVkUj1kCcG3VNT1mrO5ffYL6a8qABikV6lVA&variant_id=2511",
    category: "sold"
  },
   {
    name: "Tênis Asics Gel Kayano",
    price: 699.90,
    sold: 10000,
    discount: 35,
    image: "gel.jpg",
    link: "https://www.princeconcept.com.br/tenis/asics/gel-kayano/tenis-asics-gel-kayano-14-cream-blush?variant_id=157",
    category: "sold"
  },


];




const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const filters = document.querySelectorAll(".filter");

let index = 0;
const imagens = document.querySelectorAll(".carrossel img");

function mostrarImagem() {
  imagens.forEach(img => img.classList.remove("ativa"));
  imagens[index].classList.add("ativa");
}

function proximo() {
  index = (index + 1) % imagens.length;
  mostrarImagem();
}

function anterior() {
  index = (index - 1 + imagens.length) % imagens.length;
  mostrarImagem();
}

function openLink(url) {
  if (url !== "#") {
    window.open(url, "_blank");
  }
}

function displayProducts(filteredProducts) {
  productList.innerHTML = "";
  filteredProducts.forEach(product => {
    productList.innerHTML += `
      <div class="product-card">
        <span class="discount">-${product.discount}%</span>
        <img src="${product.image}" alt="${product.name}">
        <h4>${product.name}</h4>
        <div class="price">R$${product.price.toFixed(2)}</div>
        <div class="sold">${product.sold}+ vendidos</div>
        <button class="buy-button" onclick="openLink('${product.link}')">
          Ver produto
        </button>
      </div>
    `;
  });
}

displayProducts(products);

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(filtered);
});

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    filter.classList.add("active");

    const type = filter.dataset.filter;
    if (type === "recent") {
      displayProducts(products);
    } else {
      displayProducts(products.filter(p => p.category === type));
    }
  });
});
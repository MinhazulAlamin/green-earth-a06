const cardContainer = document.getElementById("card-container");
const cartContainer = document.getElementById("cart-container");
let carts = [];

const showSpinner = () => {
  document.getElementById("spinner").classList.remove("hidden");
};

const hideSpinner = () => {
  document.getElementById("spinner").classList.add("hidden");
};

const loadCategories = () => {
    fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((json) => displayCategories(json.categories));
};

const loadAllPlants = async () => {
  try {
    showSpinner();
    const url = `https://openapi.programming-hero.com/api/plants`; 

    const res = await fetch(url);
    const detail = await res.json();
    displayCategoriesTrees(detail.plants);
  }
  catch (error){
    console.error("error loading all plants:", error);
  }
  finally{
    hideSpinner();
  }
};

const removeActive = () => {
    const categoryButtons = document.querySelectorAll(".category-btn")
    // console.log(categoryButtons);
    categoryButtons.forEach(btn => btn.classList.remove("active"));
};

const loadCategoriesTrees = (id) => {
  showSpinner();
    // console.log(id);
    const url = `https://openapi.programming-hero.com/api/category/${id}`;
    fetch(url)
    .then((res) => res.json())
    .then((plants) => {
        removeActive();
        const clickBtn = document.getElementById(`category-btn-${id}`)
        clickBtn.classList.add("active");
        displayCategoriesTrees(plants.plants)
    })
    .finally(() => {
      hideSpinner();
    });
};

// {
//     "id": 7,
//     "image": "https://i.ibb.co.com/FkH6MRhR/banyan-min.jpg",
//     "name": "Banyan Tree",
//     "description": "A majestic shade tree with a vast canopy and iconic aerial roots. Revered in many cultures, it offers shelter to countless birds and animals.",
//     "category": "Shade Tree",
//     "price": 1200
// }

const loadPlantsDetail = async(id) => {
    const url = `https://openapi.programming-hero.com/api/plant/${id}`;
    // console.log(url);
    const res = await fetch(url);
    const details = await res.json();
    displayPlantsDetails(details.plants);
};

const displayPlantsDetails = (plant) => {
    // console.log(plant);
    const detailsBox = document.getElementById("details-container");
    detailsBox.innerHTML = `
    <div class="">
              <h1 class=" text-2xl font-bold mb-5">${plant.name}</h1>
              <img class=" max-h-58 rounded-lg w-full" src="${plant.image}" alt="">
              <h3 class="mt-5"><span class="font-bold">Category:</span> <span>${plant.category}</span></h3>
              <h3 class="mt-2"><span class="font-bold">Price:</span> <span>৳${plant.price}</span></h3>
              <p class="mt-2"><span class="font-bold">Description:</span> <span>${plant.description}</span></p>
            </div>
    `;
    document.getElementById("plant_modal").showModal();
};

const displayCategoriesTrees = (trees) => {
    const cardContainer = document.getElementById("card-container");
    cardContainer.innerHTML = "";

//     {
//     "id": 1,
//     "image": "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg",
//     "name": "Mango Tree",
//     "description": "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.",
//     "category": "Fruit Tree",
//     "price": 500
// }

    trees.forEach((plant) => {
        // console.log(plant);
        const card = document.createElement("div");
        card.innerHTML = `
        <div class="card bg-white rounded-lg">
            <div class="image-div p-4">
              <img class=" max-h-48 rounded-lg w-full" src="${plant.image}" alt="">
            </div>
            <div  class="card-body px-4 py-0">
              <h3 onclick="loadPlantsDetail(${plant.id})" class="font-semibold">${plant.name}</h3>
              <p>${plant.description}</p>
            </div>
            <div  class="category-price px-4 flex justify-between">
              <p class="bg-[#DCFCE7] text-[#15803D] rounded-full py-1 px-3 mt-2 font-medium">${plant.category}</p>
              <p class="font-bold mt-2">৳${plant.price}</p>
            </div>
            <div id="${plant.id}" class="card-btn p-4">
              <button class="btn font-medium text-white bg-[#15803D] rounded-full p-3 w-full">Add to Cart</button>
            </div>
          </div>
        `;
        cardContainer.append(card);
    });
};

const displayCategories = (categories) => {
    const categoriesContainer = document.getElementById("categories-container");
    categoriesContainer.innerHTML = "";
    
    for(let category of categories){
        // console.log(category);
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML =`
        <div class="flex flex-col pr-4">
            <button id="category-btn-${category.id}" onclick="loadCategoriesTrees(${category.id})" class="btn btn-outline btn-success text-black w-full justify-start border-none p-2 rounded font-medium category-btn"><span>${category.category_name}</span></button>
          </div>
        `;
        categoriesContainer.append(btnDiv);
    };
};

cardContainer.addEventListener("click", (e) => {
  // console.log(e.target)
  // console.log(e.target.innerText);
  if(e.target.innerText === 'Add to Cart'){
    // console.log("add to card button clicked");
    // console.log(e.target.parentNode.parentNode.children[1].children[0].innerText);
    // console.log(e.target.parentNode.parentNode.children[2].children[1].innerText);

    // handleCarts(e)

    const cartTitle = handleCarts(e);
    alert(cartTitle + ` has been added to the cart.`);

  };

});

const handleCarts = (e) => {
  const title = e.target.parentNode.parentNode.children[1].children[0].innerText;
    // const title2 = e.target.parentNode.parentNode.children[2].children[1].innerText;

    const priceText = e.target.parentNode.parentNode.children[2].children[1].innerText;
    const id = e.target.parentNode.id

    const price = parseInt(priceText.replace("৳", ""));

    carts.push({
      title: title,
      price: price,

      id: id

    })
    
    showCarts(carts);
    return title;
}

const showCarts = (carts) => {
  cartContainer.innerHTML ="";
  let totalPrice = 0;

  carts.forEach(cart => {
    totalPrice += cart.price;

    cartContainer.innerHTML += `
    <div id="cart-content"
             class="cart-box bg-[#F0FDF4] p-3 my-2 flex justify-between items-center rounded-lg ">
            <div>
              <h4 class="font-semibold">${cart.title}</h4>
              <div class="flex gap-2">
                <h4><span>${cart.price}</span></h4>
                <h4>x <span>1</span></h4>
              </div>
            </div>
            <h4 id="delete-btn" onclick="handleDeleteCart('${cart.id}')"><i class="fa-solid fa-xmark"></i></h4>
          </div>
    `;
  });
  document.getElementById("total-price").innerText = totalPrice;
};

const handleDeleteCart = (cartId) => {
  const filteredCarts = carts.filter (cart => Number(cart.id) !== Number(cartId));
  console.log(filteredCarts);
  carts = filteredCarts
  showCarts(carts)
};

loadCategories();
loadAllPlants();



// btnCategories
const btnCategories = () => {
    fetch("https://openapi.programming-hero.com/api/peddy/categories")
    .then(res => res.json())
    .then(data => displayCategories(data.categories))
    .catch((error) => console.log(error))
}
// LoadPets 
const loadPets = () => {
    fetch("https://openapi.programming-hero.com/api/peddy/pets")
    .then(res => res.json())
    .then(data => displayPets(data.pets))
    .catch((error) => console.log(error))
}

// display pets
const displayPets = (pets) => {
  const petContainer = document.getElementById('pets');
  petContainer.classList.remove("grid");
  petContainer.innerHTML="";
if(pets.length == 0){
  petContainer.innerHTML=`
  <div class="min-h-[300px] flex flex-col gap-5 justify-center items-center">
<img src ="images/error.webp"/>
<h2 class="text-center font-bold text-2xl">No Information Available</h2>
<p class="text-center">Adopting a pet brings unconditional love and companionship while giving an animal a second chance at a happy life.<br> It promotes kindness, responsibility, and emotional fulfillment.</p>
  </div>
  `
  return ;
}
else{
  petContainer.classList.add("grid")
}

pets.forEach(pet => {
  console.log(pet)
  const card = document.createElement("div");
  card.classList = " card card-compact border border-gray-300 shadow-2xl p-5"
  card.innerHTML =`
  <figure class= "">
    <img
      src=${pet.image}
      class = "w-full h-full object-cover"
      alt="Shoes" />
  </figure>
  <div class="px-0 py-2">
   <div class ="text-gray-500">
   <h2 class ="font-bold text-2xl text-black">${pet.pet_name}</h2>
   <p><i class="fa-solid fa-table-cells-large"></i> Breed : ${pet.breed}</p>
   <p> <i class="fa-regular fa-calendar"></i> Birth : ${pet.date_of_birth}</p>
   <p><i class="fa-solid fa-mercury"></i> Gender :${pet.gender}</p>
   <p><i class="fa-solid fa-dollar-sign"></i> Price : ${pet.price}$</p>
   <div class = "divider"></div>
   <div class= "flex justify-between"> 
   <button onclick="showImg('${pet.image}')" class="border border-gray-500    px-3 py-2 text-btn-color font-semibold text-lg rounded-xl"><i class="fa-regular fa-thumbs-up"></i></button>
   <button id="${pet.petId}" onclick="popup()"  class="border border-gray-500 px-3 py-2 text-btn-color font-semibold text-lg rounded-xl">Adopt</button>
   <button onclick="detailsModal(${pet.petId})" class="border border-gray-500 px-3 py-2 text-btn-color font-semibold text-lg rounded-xl">Details</button>
   </div>
   </div>
    </div>
  `
  petContainer.append(card);
});
}
// modal-2=========================>>


// MOdal -1==================>
  
  let detailsModal = async (petId) => {
    let modalPopup = document.querySelector("#my_modal_1")
    modalPopup.innerHTML = ""
    let res = await fetch(`https://openapi.programming-hero.com/api/peddy/pet/${petId}`)
    let data = await res.json()
    let petDetails = data.petData
    let {breed, date_of_birth, price, gender, image, vaccinated_status, pet_name, pet_details} = petDetails


    let div = document.createElement("div")
    div.classList = "modal-box"
    div.innerHTML = `
    <div class="flex mb-5 justify-center">
    <img class="rounded-lg" src="${image}" alt="">
    </div>
    <h2 class="text-xxl my-3 font-bold">${pet_name}</h2>
  <div class="grid grid-cols-2">
    <div class="flex gap-1">
      <i class="fa-solid fa-globe"></i>
      <p class="text-xs mb-2 text-gray-600">Breed: ${breed }</p>
    </div>
    <div class="flex gap-1">
      <i class="fa-regular fa-calendar"></i>
      <p class="text-xs mb-2 text-gray-600">Birth: ${date_of_birth }</p>
    </div>
    <div class="flex gap-1">
      <i class="fa-solid fa-mercury"></i>
      <p class="text-xs mb-2 text-gray-600">Gender: ${gender }</p>
    </div>
    <div class="flex gap-1">
      <i class="fa-solid fa-dollar-sign"></i>
      <p class="text-xs mb-2 text-gray-600">Price : ${price } $</p>
    </div>
    <div class="flex gap-1">
      <i class="fa-brands fa-dropbox"></i>
      <p class="text-xs mb-2 text-gray-600">Vaccinated status: ${vaccinated_status }</p>
    </div>
  </div>
  <hr class="my-4">
  <div>
    <h2 class="text-xl font-bold my-3">Details Information</h2>
    <p class="text-xs mb-5 text-gray-700">${pet_details}</p>
  </div>

  
  <div class="">
    <form method="dialog">
      <button class="btn bg-btn-color text-white w-full">Close</button>
    </form>
  </div>
    `
    modalPopup.appendChild(div)
      my_modal_1.showModal()
  }


// loadCategory video section 
const loadCategoryVideo = (id) => {
  document.getElementById('spinner').style.display = "block";
  // alert(id); 
  setTimeout(() => {
    fetch(`https://openapi.programming-hero.com/api/peddy/category/${id}`)
    .then(res => res.json())
    .then(data => displayPets(data.data))
    .catch(error => console.error('Error:', error));
    displayCategories();
  },2000);
  
}
// displayCategories
const displayCategories = (categories) => {
      const categoryContainer = document.getElementById('categories');
      document.getElementById('spinner').style.display = "none";
        categories.forEach(item => {
        const buttonContainer = document.createElement("div");
        buttonContainer.classList = "flex gap-2 justify-center text-center rounded-lg py-4 px-5 items-center"
        buttonContainer.innerHTML =`
    <button onclick="loadCategoryVideo ('${item.category}')" class="btn btn-lg">
    <img src = "${item.category_icon}">
    <p>${item.category}</p></button>
    `;
    categoryContainer.append(buttonContainer);
    
});
}

// side image
const showImg = (image) =>{
const imageContainer = document.getElementById('image-container');
const div = document.createElement('div');
div.classList = "h-22 rounded-2xl bg-rose-400 border-2  p-1";
div.innerHTML =`
<div class = "">
<img class="rounded-lg " src ="${image}"/>
</div>
`
imageContainer.appendChild(div);
}
// pet details ========>
  const petDetails = () =>{
    const detailsButton = document.getElementById("details");
    console.log('clicked')
  }
// short section



btnCategories();
loadPets();
petDetails();
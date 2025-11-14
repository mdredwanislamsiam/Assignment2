
fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=a`)
        .then((res) => res.json())
        .then((data) => showsearch(data)); 
    document.getElementById("searchbar").value = ""; 


document.getElementById("searchbtn").addEventListener("click", (e) => {
    const searchfor = document.getElementById("searchbar").value;    
    if (!searchfor) {
        fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=a`)
            .then((res) => res.json())
            .then((data) => showsearch(data)); 
        document.getElementById("searchbar").value = ""; 
        return;
    }

    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchfor}`)
        .then((res) => res.json())
        .then((data) => showsearch(data)); 
    
    document.getElementById("searchbar").value = ""; 
}); 

const showsearch = (data) => {
    const container = document.getElementById("food-container");
    
    container.innerHTML = ""; 

    if (!data.drinks) {
        container.innerHTML = ` <h1> No Food Found! </h1>`; 
        return; 
    }

    data.drinks.forEach((element) => {
        const div = document.createElement("div"); 
        div.classList.add("drinks");
        div.addEventListener("click", () => showdetails(element)); 
        div.innerHTML = `
            <img class="drink-img" src="${element.strDrinkThumb}" alt="drink-pic" />
            <h2 class="drink-name" >${element.strDrink.slice(0, 20)}</h2>
            <h3 class="drink-cate fs-6">Category: ${element.strCategory}</h3>
            <p class="drink-instruction"> Instructions: ${element.strInstructions.slice(0, 15)}...</p>
            <div class="text-center">
                <button type="button" class="drink-btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
                Details
                </button>
                <button class="drink-btn" onclick="addtocart('${element.strDrink}','${element.strDrinkThumb}')" >Add To Cart</button>
            </div>
        `;
        container.appendChild(div); 
    });
}

const showdetails = (element) => { 
    document.getElementById("exampleModalLabel").innerHTML= `
        <h1 class="" >${element.strDrink.slice(0, 20)}</h1>
    `; 
    document.getElementById("modal-content").innerHTML = `
        <img class="drink-img" src="${element.strDrinkThumb}" alt="food-pic" />
        <h3 class="m-1">Details</h3>
        <h2 class="" >Category: ${element.strCategory}</h2>
        <h3 class="">Alcoholic: ${element.strAlcoholic}</h3>
        <p class=""> Instructions: ${element.strInstructions}</p>
        
    `; 

}
let count = 0; 

const addtocart = (name, img) => {
    count += 1; 
    if (count > 7) {
        alert(); 
        return; 
    }
    const cnt = document.getElementById("cart-count"); 
    cnt.innerHTML = parseFloat(cnt.innerHTML) + 1; 
    const container = document.getElementById("cart-table");
    const tr = document.createElement("tr"); 
    tr.classList.add("table-row")
    tr.innerHTML = `
            <td>${count}</th>
            <td> <img class="drink-icon" src="${img}" alt="drink icon" /></th>
            <td>${name}</th>
    `; 
    container.appendChild(tr); 
    
}
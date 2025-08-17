let j = 1;
for (let i = 100; i <= 105; i++) {
    let a = String.fromCharCode(i)
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${a}`)
        .then(response => response.json())
        .then(data => {
            output(data.drinks)
        });

}

let output = (data) => {
    let output_ = document.getElementById("output_")
    data.forEach((element) => {
        let div = document.createElement("div")
        div.classList.add("drink_")
        div.innerHTML = `
        <img class="output_image" src="${element.strDrinkThumb}">
        <div class="ms-2 mt-2">
        <div class="fs-5"><span class="fs-5 fw-bold ">Name : </span>${element.strDrink}</div>
        <div class="fs-5"><span class="fs-5 fw-bold">Category :  </span>${element.strCategory}</div>
        <div class="fs-5"><span class="fs-5 fw-bold">Instructions : </span>${element.strInstructions.slice(0, 20)}...</div>
        </div>
        <div class="Cart__ d-flex justify-content-center gap-5">
        <button  class="btn btn-outline-secondary _cart_" >Add to cart</button>
        <button id="details" class="btn btn-outline-secondary" >Details</button>
        </div>
        
        `
        div.querySelector("button").addEventListener("click", (e) => {
            add_cart(element.strDrinkThumb, element.strDrink)
            e.target.innerHTML = `<span class="text-danger">Already Selected</span>`
        })
        div.querySelector("#details").addEventListener("click", () => {
            details(element.strDrink, element.strDrinkThumb, element.strCategory, element.strAlcoholic, element.strInstructions.slice(0, 150))
        })
        output_.appendChild(div)
        // onclick = "details('${element.strDrink}','${element.strDrinkThumb}','${element.strCategory}','${element.strAlcoholic}','${element.strInstructions.slice(0, 150)}')"
    });

}

let add_cart = (element_1, element_2) => {
    if (j > 7) {
        alert("Sorry,You can not add more than seven drinks at once.")
        return
    }
    let total_cart = document.getElementById("total_cart")
    total_cart.innerHTML = j
    const add_to_cart = document.getElementById("add_to_cart")
    div = document.createElement("div")
    div.innerHTML = `
    <div class="d-flex justify-content-between ms-5 me-5 ">
    <div class="w-25">${j}</div>
    <div class="w-25 ms-5"><img class="cart_image" src="${element_1}"></div>
    <div class="w-50 ms-5 fs-6">${element_2}</div>
    </div>
    <hr>
    `

    add_to_cart.appendChild(div)
    j = j + 1
}

const search_ = () => {
    let output_ = document.getElementById("output_")
    let input_ = document.getElementById("input_").value
    if (input_ == "") {
        alert("Search is empty.")
    }
    else {
        output_.innerHTML = " "
    }



    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${input_}`)
        .then(response => response.json())
        .then(data => {
            if (!data.drinks) {
                console.log("Not Found")
                output_.innerHTML = `
                <div class="fs-4 fw-bold ms-auto me-auto ">Not Found</div>
                
                `
                return
            }
            output(data.drinks)
        });

}

const details = (element, element_1, element_2, element_3, element_4) => {
    // console.log(element, element1)
    const output = document.getElementById("output_")
    div = document.createElement("div")
    div.classList.add("details_")
    div.innerHTML = `
    <div class="d-flex justify-content-between mb-3">
    <div class="fs-5 fw-bold">${element}</div>
    <div><button onclick="remove()"><i class="fa-solid fa-xmark"></i></button></div>
    </div>
    <img class="details_image" src="${element_1}">
    <div class="fw-bold">Details</div>
    <div><span class="fw-bold" >Category : </span>${element_2}</div>
    <div><span class="fw-bold" >Alcoholic : </span>${element_3}</div>
    <div><span class="fw-bold" >Instructions : </span>${element_4}...</div>

    <button onclick="remove()" class="Cart__ close_">colse</button>
    `
    output.appendChild(div)
}
const remove = () => {
    const output = document.getElementById("output_")
    const details_class = document.getElementsByClassName("details_")
    output.removeChild(details_class[0])
    output(data)
}
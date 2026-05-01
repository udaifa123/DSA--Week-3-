//_________________________PART 1: SORTING PROBLEMS (REAL PRODUCT DATA)_____________________________
//____________________________Problem 1: Sort products by price__________________________
let products=[
    {name:"Phone",price:20000},
    {name:"Laptop",price:800000},
    {name:"Tablet",price:40000}
];

function sortByPrice(arr){
    return arr.sort((a,b)=>a.price-b.price);
}
console.log("Sort by Price:",sortByPrice(products))




//_________________________________Problem 2: Sort by rating (high → low)___________________________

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
let items =[
    {name:"A",rating:4.2},
    {name:"B",rating:4.8},
    {name:"C",rating:3.9}
];

function sortByRating(arr){
    return arr.sort((a,b)=>b.rating-a.rating);
}

console.log("Sort by Rating:",sortByRating(items))




//_________________________________PART 2: SEARCH PROBLEMS____________________________
//_____________________Problem 3: Search product by name___________________________
function searchProduct(arr,query){
    return arr.filter(item=>
        item.name.toLowerCase().includes(query.toLowerCase())
    );
}

console.log(searchProduct(products,"lap"))




//_____________________________Problem 4: Find product using binary search (sorted by price)_______________________
function binarySearchProduct(arr,target){
    let left=0,right=arr.length-1;

    while(left<=right){
        let mid=Math.floor((left+right)/2);

        if(arr[mid].price===target){
            return arr[mid];
        }else if(arr[mid].price<target){
            left=mid+1;
        }else{
            right=mid-1;
        }
    }
    return null;
}

let sorted=sortByPrice(products);
console.log(binarySearchProduct(sorted,40000))






//__________________________________PART 3: INFINITE SCROLL (IMPORTANT)______________________________
function infiniteScroll(data,page,limit){
    let start=(page-1)*limit;
    let end=start+limit;

    return data.slice(start,end);
}

let data=[1,2,3,4,5,6,7,8,9,10];

console.log("Page 1:",infiniteScroll(data,1,3))
console.log("Page 2:",infiniteScroll(data,2,3))





//___________________________________MERN USE CASE (VERY IMPORTANT)__________________________
//_______________________Example: E-commerce Search API__________________________
function getProducts(products,query,page,limit){
    let filtered=products.filter(p=>
        p.name.toLowerCase().includes(query.toLowerCase())
    );

    let sorted=filtered.sort((a,b)=>a.price-b.price);

    let start=(page-1)*limit;
    let end=start+limit;

    return sorted.slice(start,end);
}
console.log(getProducts(products,"",1,2))





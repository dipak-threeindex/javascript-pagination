
// const items = [];

//  for (let i = 1; i <= 93; i++) {
//      items.push(`item ${i}`);
//  }


async function getDataFromAPI(){
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        if(!response.ok){
            throw new Error("Api Request Fail !");
        }
        const data = await response.json();
        return data;       
    } catch (error) {
        console.log(error);
    }   
}
let items = [];
let filterItems = [];

async function loadProducts() {
    const data = await getDataFromAPI();
    items = data;
    filterItems = [...items];
    exactPages = filterItems.length / itemPerpage;
    totalPages = Math.ceil(exactPages);
    pageLode(1, getData(1));
}

loadProducts();


let itemPerpage = 5;
let currentPage = 1;
let exactPages = filterItems.length/itemPerpage;
let totalPages = Math.ceil(exactPages);

 //input Box
let input = document.getElementById("search_data");
input.addEventListener("input",()=>{
    if(input.value !== ""){
           searchData()
    }else{
        filterItems=items;
        changePerPageItems();
        pageLode(currentPage,getData(currentPage))
    }
})
// console.log(input.value);

// Lable for show data
const showData = document.getElementById("show_data");
const dropDownPerPage = document.getElementById("page_item");
dropDownPerPage.addEventListener("change",changePerPageItems)

const listEl = document.getElementById("list");
const pageInfoEl = document.getElementById("page-info");
const prevBtn = document.getElementById("prev");
prevBtn.innerText="<";

const nextBtn = document.getElementById("next");
nextBtn.innerText=">";

const products = document.getElementById("products")

// change page numbers
function changePerPageItems(){
    itemPerpage=Number(dropDownPerPage.value);
    exactPages = filterItems.length/itemPerpage;
    totalPages = Math.ceil(exactPages);
    pageLode(1,getData(1))
}

// for search Data 
function searchData(){
    let inputData = input.value;
    // console.log(inputData);
    let data = getData(currentPage);
    // showData.innerHTML="";
    // console.log(inputData);
    filterItems = items.filter(item => item.title.toLowerCase().includes(inputData.toLowerCase()))
    totalPages = Math.ceil(filterItems.length/itemPerpage);
    pageLode(1,getData(1));
}

// data faching from array
function getData(page){
    currentPage = page;
    const start = (page - 1) * itemPerpage;
    const end = start + itemPerpage;
    const pageItems = filterItems.slice(start,end);
    return pageItems;
}

//for page render
function pageLode(page,pageData){
    // const pageItems = pageData;
    products.innerHTML=pageData.map(item => `
            <div class="cart">
                <h4>${item.title}</h4>
                <img src="${item.image}">
                <p>${item.description}</p>
            </div>`).join("");
    
            // listEl.innerHTML = pageData.map(item => `<li>${item}</li>`).join("");
    prevBtn.disabled = page === 1;
    nextBtn.disabled = page === totalPages;
    pageNumbers();
}

//for new page Number 
function pageNumbers(){
    pageInfoEl.innerHTML="";
    let lastPage =0;
    for(let i=1; i<= totalPages;i++){
        if(i==1||i===currentPage
        ||i===currentPage-1
        ||i===currentPage+1
        ||i===totalPages)
        {
            if(i-lastPage >1||(lastPage+1===totalPages && lastPage!==totalPages-1)){
                const txt = document.createElement("span");
                txt.textContent="...";
                pageInfoEl.appendChild(txt);
            }
            const btn = document.createElement("button");
            btn.textContent = i;
    
            if(i === currentPage){
                btn.disabled = true;
                btn.style.fontWeight = "bolt"
                btn.style.color = "red"
            }

            btn.addEventListener("click",()=> pageLode(i,getData(i)));
            pageInfoEl.appendChild(btn);
            lastPage=i;
        }
    }
}

prevBtn.addEventListener("click",()=>{
    if(currentPage>1){
        pageLode(currentPage-1,getData(currentPage-1));
    }
});

nextBtn.addEventListener("click",()=>{
    if(currentPage<totalPages){
        pageLode(currentPage+1,getData(currentPage+1));
    }
});

pageLode(1,getData(1));

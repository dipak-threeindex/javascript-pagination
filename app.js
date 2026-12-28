async function getDataFromAPI(){
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        if(!response.ok){
            throw new Error("Api Request Fail !");
        }
        return await response.json();
    } catch (error) {
        console.log(error);
    }   
}
let items = [];
let filterItems = [];

async function loadProducts() {
    items = await getDataFromAPI();
    filterItems = [...items];
    totalPages = Math.ceil(filterItems.length / itemPerpage);
    pageLode(1, getData(1));
}
loadProducts();

let itemPerpage = 5;
let currentPage = 1;
let totalPages = Math.ceil(filterItems.length/itemPerpage);
//input Box
let input = document.getElementById("search_data");

const dropDownPerPage = document.getElementById("page_item");
dropDownPerPage.addEventListener("change",changePerPageItems);
const pageInfoEl = document.getElementById("page-info");
const prevBtn = document.getElementById("prev");
prevBtn.innerText="<";
const nextBtn = document.getElementById("next");
nextBtn.innerText=">";
const products = document.getElementById("products")

// change page numbers
function changePerPageItems(){
    itemPerpage=Number(dropDownPerPage.value);
    totalPages = Math.ceil(filterItems.length/itemPerpage);
    pageLode(1,getData(1))
}
// for search Data 
function searchData(){
    let inputData = input.value.toLowerCase();
    filterItems = items.filter(item => item.title.toLowerCase().includes(inputData))
    totalPages = Math.ceil(filterItems.length/itemPerpage);
    pageLode(1,getData(1));
}
function getData(page){
    currentPage = page;
    const start = (page - 1) * itemPerpage;
    const pageItems = filterItems.slice(start,start + itemPerpage);
    return pageItems;
}
function pageLode(page,pageData){
    products.innerHTML=pageData.map(item => `
            <div class="cart">
                <h4>${item.title}</h4>
                <img src="${item.image}">
                <p>${item.description}</p>
            </div>`).join("");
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
                btn.style.color = "red"
            }
            btn.addEventListener("click",()=> pageLode(i,getData(i)));
            pageInfoEl.appendChild(btn);
            lastPage=i;
        }
    }
}
prevBtn.addEventListener("click",()=>{
        pageLode(currentPage-1,getData(currentPage-1));
});
nextBtn.addEventListener("click",()=>{
    pageLode(currentPage+1,getData(currentPage+1));
});
input.addEventListener("input",()=>{
    if(input.value !== ""){
           searchData()
    }else{
        filterItems=items;
        changePerPageItems();
        pageLode(currentPage,getData(currentPage))
    }
})
pageLode(1,getData(1));
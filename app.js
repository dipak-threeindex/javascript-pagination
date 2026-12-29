let items = [],filterItems = [];
let itemPerpage = 5,currentPage = 1,totalPages = 0;

const input = document.getElementById("search_data");
const dropDownPerPage = document.getElementById("page_item");
const pageInfoEl = document.getElementById("page-info");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const products = document.getElementById("products")
const loader = document.getElementById("loader")

async function getDataFromAPI(){
    try{
        loader.classList.add("active")
        pageInfoEl.parentElement.style.display="none"
        const response = await fetch("https://fakestoreapi.com/products");
        if(!response.ok) throw new Error("Api Request Fail !");
        items = await response.json();
        filterItems = [...items];
        pageLode(1)
    }catch (error) {
        console.log(error.message);
    }finally{
        loader.classList.remove("active")
        pageInfoEl.parentElement.style.display="flex";
    }
}
getDataFromAPI()

function pageLode(page) {
    currentPage = page;
    totalPages = Math.ceil(filterItems.length / itemPerpage);

    const start = (page - 1) * itemPerpage;
    const data = filterItems.slice(start, start + itemPerpage);

    products.innerHTML = data.length? data.map(item => `
        <div class="cart">
            <h4>${item.title}</h4>
            <img src="${item.image}" alt="${item.title}">
            <p>${item.description}</p>
        </div>
    `).join(""): "<h3>No products found!</h3>";
    
    prevBtn.disabled = page <= 1;
    nextBtn.disabled = page >= totalPages;    
    
    //page Number
    pageInfoEl.innerHTML="";
    let pages =[...new Set([1,currentPage,currentPage-1,currentPage+1,totalPages])].filter(p => p >= 1 && p <= totalPages).sort();
    let lastPage =0;
    pages.forEach(i=>{
        if (i - lastPage > 1) pageInfoEl.append("...");
        const btn = document.createElement("button");
        btn.textContent = i;
        btn.disabled = i === currentPage;
        if (btn.disabled) btn.style.color = "red";
        btn.addEventListener("click",()=>{pageLode(i)});
        pageInfoEl.appendChild(btn);
        lastPage= i;
    });
}

prevBtn.addEventListener("click",()=>{pageLode(currentPage-1)});
nextBtn.addEventListener("click",()=>{pageLode(currentPage+1)});
input.addEventListener("input", () => {
    const searchValue = input.value.trim().toLowerCase();
    filterItems = items.filter(item =>item.title.toLowerCase().includes(searchValue));
    pageLode(1);
});
dropDownPerPage.addEventListener("change",()=>{
    itemPerpage=Number(dropDownPerPage.value);
    pageLode(1)
}); 
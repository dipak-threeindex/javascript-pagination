let items = [],filterItems = [];
let itemPerpage = 5,currentPage = 1,totalPages = 0;

const input = document.getElementById("search_data");
const dropDownPerPage = document.getElementById("page_item");
const pageInfoEl = document.getElementById("page-info");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const products = document.getElementById("products")

async function getDataFromAPI(){
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        if(!response.ok) throw new Error("Api Request Fail !");
        items = await response.json();
        filterItems = [...items];
        pageLode(1);
    } catch (error) {
        console.log(error);
    }   
}
getDataFromAPI()
function pageLode(page) {
    currentPage = page;
    totalPages = Math.ceil(filterItems.length / itemPerpage);
    const start = (page - 1) * itemPerpage;
    const data = filterItems.slice(start, start + itemPerpage);
    products.innerHTML = data.map(item => `
        <div class="cart">
            <h4>${item.title}</h4>
            <img src="${item.image}" alt="${item.title}">
            <p>${item.description}</p>
        </div>
    `).join("");
    prevBtn.disabled = page <= 1;
    nextBtn.disabled = page >= totalPages;
    //page Number
    pageInfoEl.innerHTML="";
    let lastPage =0;
    for(let i=1; i<= totalPages;i++){
        if(i==1 || i===currentPage || i===currentPage-1 || i===currentPage+1 || i===totalPages)
        {
            if(i-lastPage >1||(lastPage+1===totalPages && lastPage!==totalPages-1)){
                const dots = document.createElement("span");
                dots.textContent = "...";
                pageInfoEl.appendChild(dots);
            }
            const btn = document.createElement("button");
            btn.textContent = i;
            btn.disabled = i === currentPage;
            if (btn.disabled) btn.style.color = "red";

            btn.onclick = () => pageLode(i);
            pageInfoEl.appendChild(btn);
            lastPage= i;
        }
    }
}

prevBtn.onclick=()=>{pageLode(currentPage-1)}
nextBtn.onclick=()=>{pageLode(currentPage+1)}

input.addEventListener("input",()=>{
    filterItems = items.filter(item => 
        item.title.toLowerCase().includes(input.value.toLowerCase().trim())
    );
    pageLode(1)
});
dropDownPerPage.addEventListener("change",()=>{
    itemPerpage=Number(dropDownPerPage.value);
    pageLode(1)
});
pageLode(1);

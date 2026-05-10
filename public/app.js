let allItems = [];
let filteredItems = [];
let currentPage = 1;
const perPage = 3;

function load(){
    fetch('/items')
    .then(res => res.json())
    .then(data => {
        allItems = data;
        filteredItems = data;
        currentPage = 1;
        showPage();
    });
}

function search(){
    const text = document.getElementById("search").value.toLowerCase();

    filteredItems = allItems.filter(i =>
        i.name.toLowerCase().includes(text)
    );

    currentPage = 1;
    showPage();
}

function sortAZ(){
    filteredItems.sort((a,b) => a.name.localeCompare(b.name));
    currentPage = 1;
    showPage();
}

function showPage(){

    let totalPages = Math.ceil(filteredItems.length / perPage);

    let start = (currentPage - 1) * perPage;
    let items = filteredItems.slice(start, start + perPage);

    let html = "";

    items.forEach(i => {
        html += `
        <div class="card">
            <div class="actions">
                <button onclick="edit(${i.id}, '${i.name}', '${i.description}')">✏️</button>
                <button onclick="removeItem(${i.id})">❌</button>
            </div>
            <h3>${i.name}</h3>
            <p>${i.description}</p>
        </div>
        `;
    });

    document.getElementById("list").innerHTML = html;
    document.getElementById("page").innerText = currentPage + " / " + totalPages;
}

function next(){
    let totalPages = Math.ceil(filteredItems.length / perPage);
    if(currentPage < totalPages){
        currentPage++;
        showPage();
    }
}

function prev(){
    if(currentPage > 1){
        currentPage--;
        showPage();
    }
}

function add(){
    const name = prompt("Название товара");
    const description = prompt("Описание товара");

    if(!name || !description || name.trim()==="" || description.trim()===""){
        alert("Поля не должны быть пустыми");
        return;
    }

    fetch('/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description })
    }).then(load);
}

function edit(id, oldName, oldDesc){
    const name = prompt("Новое название", oldName);
    const description = prompt("Новое описание", oldDesc);

    if(!name || !description || name.trim()==="" || description.trim()===""){
        alert("Поля не должны быть пустыми");
        return;
    }

    fetch('/items/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description })
    }).then(load);
}

function removeItem(id){
    fetch('/items/' + id, {
        method: 'DELETE'
    }).then(load);
}

window.onload = load;
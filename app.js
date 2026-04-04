const nameBook = document.getElementById("book-title");
const muallif = document.getElementById("book-author");
const addBtn = document.getElementById("add-btn");
const totalBooks = document.getElementById("total-books");
const list = document.getElementById("book-list");
let kitobSoni = 0;

addBtn.addEventListener("click", () => {
    const namebk = nameBook.value.trim();
    const author = muallif.value.trim(); 

    if (namebk === "" || author === "") {
        alert("Please, complete your book name and book's author!");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <div class="book-info">
            <span class="book-title">${namebk}</span> -  
            <span class="book-author">${author}</span>
        </div>
        <button class="delete-btn">X</button>
    `;
    list.appendChild(li);

    kitobSoni++; 
    totalBooks.innerText = kitobSoni;

    const removeBtn = li.querySelector(".delete-btn");
    removeBtn.addEventListener("click", () => {
        li.remove(); 
        kitobSoni--; 
        totalBooks.innerText = kitobSoni; 
    });


    nameBook.value = "";
    muallif.value = "";
});
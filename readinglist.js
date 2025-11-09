function loadList() {
    let list = JSON.parse(localStorage.getItem("books") || "[]");
    let div = document.getElementById("bookList");
    div.innerHTML = "";

    if (list.length === 0) {
        div.innerHTML = "No books added yet.";
        return;
    }

    list.forEach((book, index) => {
        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Status: ${book.read ? " Read" : " Not read"}</p>

            <textarea placeholder="Write summary..." 
                onkeyup="updateSummary(${index}, this.value)">${book.summary}</textarea>

            <button onclick="markRead(${index})">Mark as Read</button>
            <button onclick="deleteBook(${index})" style="background:red">Delete</button>
        `;

        div.appendChild(card);
    });
}

function markRead(i) {
    let list = JSON.parse(localStorage.getItem("books"));
    list[i].read = true;
    localStorage.setItem("books", JSON.stringify(list));
    loadList();

    alert("Book marked as read successfully!");
}


function deleteBook(i) {
    let list = JSON.parse(localStorage.getItem("books"));
    list.splice(i, 1);
    localStorage.setItem("books", JSON.stringify(list));
    loadList();
}
function deleteBook(i) {
    let confirmDelete = confirm("Are you sure you want to delete this book from your reading list?");

    if (!confirmDelete) {
        return; // user canceled
    }

    let list = JSON.parse(localStorage.getItem("books"));
    list.splice(i, 1);
    localStorage.setItem("books", JSON.stringify(list));
    loadList();
}


function updateSummary(i, value) {
    let list = JSON.parse(localStorage.getItem("books"));
    list[i].summary = value;
    localStorage.setItem("books", JSON.stringify(list));
}

loadList();

async function searchAuthor() {
    let name = document.getElementById("authorInput").value;
    let resultsDiv = document.getElementById("results");

    resultsDiv.innerHTML = "Loading...";

    let data;

    try {
        // ✅ If running in Electron (window.api EXISTS)
        if (window.api && window.api.fetchAuthor) {
            data = await window.api.fetchAuthor(name);
        } 
        // ✅ If running in Chrome (fallback normal fetch)
        else {
            let response = await fetch(`https://openlibrary.org/search/authors.json?q=${name}`);
            data = await response.json();
        }
    } catch (err) {
        resultsDiv.innerHTML = "Error fetching data.";
        console.error(err);
        return;
    }

    resultsDiv.innerHTML = "";

    if (!data.docs || data.docs.length === 0) {
        resultsDiv.innerHTML = "No authors found.";
        return;
    }

    // Loop through authors
    for (let author of data.docs.slice(0, 25)) { // limit to first 25 authors
        let topBooks = author.top_work ? author.top_work : "No top work listed";

        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `<h3>${author.name}</h3><p><strong>Top Work:</strong> ${topBooks}</p>`;
        resultsDiv.appendChild(card);

        // Fetch books for this author
        try {
            let worksResp = await fetch(`https://openlibrary.org/search.json?author=${encodeURIComponent(author.name)}&limit=5`);
            let worksData = await worksResp.json();

            if (worksData.docs && worksData.docs.length > 0) {
                worksData.docs.forEach(book => {
                    let ebookAvailable = book.ebook_count_i > 0 ? "Yes" : "No";
                    let editionCount = book.edition_count || "N/A";
                    let publishedYear = book.first_publish_year || "N/A";

                    let bookCard = document.createElement("div");
                    bookCard.className = "book-card";

                    bookCard.innerHTML = `
                        <h4>${book.title}</h4>
                        <p><strong>Author:</strong> ${author.name}</p>
                        <p><strong>Editions:</strong> ${editionCount}</p>
                        <p><strong>Published Year:</strong> ${publishedYear}</p>
                        <p><strong>E-Book Available:</strong> ${ebookAvailable}</p>
                        <button onclick="addBook('${book.title}', '${author.name}')">Add to Reading List</button>
                    `;

                    resultsDiv.appendChild(bookCard);
                });
            }
        } catch (err) {
            console.error("Error fetching books for author:", err);
        }
    }
}

function addBook(title, author) {
    let list = JSON.parse(localStorage.getItem("books") || "[]");

    list.push({
        title,
        author,
        read: false,
        summary: ""
    });

    localStorage.setItem("books", JSON.stringify(list));
    alert("Book added to reading list!");
}

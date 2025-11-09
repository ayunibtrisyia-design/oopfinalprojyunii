const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("api", {
    fetchAuthor: async (name) => {
        const res = await fetch(`https://openlibrary.org/search/authors.json?q=${name}`);
        return res.json();
    }
});

const url = "https://jsonplaceholder.typicode.com/posts";

document.getElementById("loadBtn").onclick = async function () {

    document.getElementById("loading").innerText = "Loading...";

    try {
        let res = await fetch(url);
        let data = await res.json();

        let box = document.getElementById("destinations");
        box.innerHTML = "";

        for (let i = 0; i < 6; i++) {
            box.innerHTML +=
                "<div class='card'>" +
                "<h3>" + data[i].title.substring(0,20) + "</h3>" +
                "<p>" + data[i].body.substring(0,70) + "...</p>" +
                "</div>";
        }

        document.getElementById("loading").innerText = "";

    } catch (e) {
        document.getElementById("loading").innerText = "Error";
    }
};

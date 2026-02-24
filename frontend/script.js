async function clearClutter() {
    const pathInput = document.getElementById("imageA").value;

    if (!pathInput) {
        alert("Enter a valid path!");
        return;
    }

    try {
        const res = await fetch("http://localhost:5000/clear-clutter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ basePath: pathInput })
        });
        const data = await res.json();
        alert(data.message || data.error);
    } catch (err) {
        alert("Error connecting to server: " + err.message);
    }
}

document.querySelector(".clsbutton").addEventListener("click", clearClutter);
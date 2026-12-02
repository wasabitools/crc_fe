const API_URL = "api";

async function updateCounter() {
    const counterElement = document.getElementById("visitor-counter");
    try {
        const res = await fetch(API_URL, { method: "POST" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const { count } = await res.json();
        counterElement.textContent = Number(count).toLocaleString();
    } catch (err) {
        console.log("Visitor counter has failed:", err)
        counterElement.textContent = "N/A"
    }
}

updateCounter();
function saveGame() {
    localStorage.setItem("foc_save", JSON.stringify(state));
}

function loadGame() {
    const data = localStorage.getItem("foc_save");
    if (data) {
        state = JSON.parse(data);
    }
}

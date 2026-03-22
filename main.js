function loadGame() {
    const name = prompt("Enter your name:");
    if (!name) return;

    state.playerName = name;
    state.currentScene = "start";

    document.getElementById("menu").style.display = "none";

    document.getElementById("game").style.display = "block";

    renderScene();
}
let isTyping = false;

async function renderScene() {
  
      const scene = scenes[state.currentScene];

      const bg = document.getElementById("background");
            bg.style.backgroundImage = `url(${scene.background})`;
      const textEl = document.getElementById("text");
      const choicesEl = document.getElementById("choices");

            choicesEl.innerHTML = "";
            textEl.innerHTML = "";

            isTyping = true;

            for(let line of scene.text) {
              await typeLine(textEl, line.replace("{playerName}", state.playerName));
            }

            isTyping = false;

      scene.choices.forEach(choice => {
      const btn = document.createElement("button");
            btn.innerText = choice.text;

            btn.onclick = () => {
              if (isTyping) return;

              state.lastChoice = choice.text;
              state.currentScene = choice.next;

              saveGame();
              renderScene();
            };
                    
      choicesEl.appendChild(btn);
  });
}

function typeLine(element, text) {
  return new Promise(resolve => {
    let i = 0;
    const speed = 25;
    const p = document.createElement("p");
      element.appendChild(p);

      function typing() {
        if (i < text.length) {
          p.innerHTML += text.charAt(i);
          i++;
          setTimeout(typing, speed);
        } else {
          setTimeout(resolve, 300);
        }
      }

      typing();
  });
}
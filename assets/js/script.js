const programmingLanguage = 'JavaScript';
const js = programmingLanguage[0] + programmingLanguage[4];

// Renderiza os índices visuais
  const wordDisplay = document.getElementById('wordDisplay');
  const highlights = [0, 4];
 
  programmingLanguage.split('').forEach((letter, index) => {
    const isHighlight = highlights.includes(index);
    wordDisplay.innerHTML += `
      <div class="letter-box">
        <div class="letter ${isHighlight ? 'highlight' : ''}">${letter}</div>
        <div class="letter-index ${isHighlight ? 'highlight' : ''}">${index}</div>
      </div>
    `;
  });
 
  function runCode() {
    console.log(js);
    const output = document.getElementById('consoleOutput');
    output.textContent = js;
    output.classList.remove('visible');
    void output.offsetWidth; // reflow para reiniciar animação
    output.classList.add('visible');
  }
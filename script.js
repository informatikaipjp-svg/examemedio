// Xave Resposta ne'ebé loos ba pergunta 1 to'o 12
const correctAnswers = {
    1: "B",  // Dili
    2: "C",  // 2002
    3: "A",  // Ramelau
    4: "C",  // Tetum no Portuges
    5: "A",  // Luta ba libertasaun
    6: "B",  // Tasi Timor
    7: "A",  // Mari Alkatiri
    8: "B",  // 12 de Novembro
    9: "C",  // Ermera
    10: "B", // Francisco Xavier do Amaral
    11: "C", // Ai-Kameli
    12: "A"  // FALINTIL
};

function calculateScore() {
    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const className = document.getElementById("className").value.trim();
    
    // Validasaun dadus tenke kompletu antes submete
    if (name === "" || id === "" || subject === "" || className === "") {
        alert("Favor preenxe hotu Ita-nia Dadus kompletu antes submete!");
        return;
    }

    let totalCorrect = 0;

    // Sura resposta husi kestaun q1 to'o q12
    for (let i = 1; i <= 12; i++) {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected && selected.value === correctAnswers[i]) {
            totalCorrect++;
        }
    }

    // Kalkula valor ho formula: (Loos / 12) * 100
    let finalScore = Math.round((totalCorrect / 12) * 100);

    // Hatudu dadus hotu ba kaxote rezultadu
    const resultBox = document.getElementById("result-box");
    document.getElementById("res-name").innerText = name;
    document.getElementById("res-id").innerText = id;
    document.getElementById("res-subject").innerText = subject;
    document.getElementById("res-class").innerText = className;
    document.getElementById("res-correct").innerText = totalCorrect;
    document.getElementById("res-score").innerText = finalScore;

    // Determina Status (Passa se valor boot ka hanesan 50)
    if (finalScore >= 50) {
        document.getElementById("res-status").innerText = "PASSA (Aprovadu)";
        resultBox.className = "result-card pass";
    } else {
        document.getElementById("res-status").innerText = "LA PASSA (Reprovadu)";
        resultBox.className = "result-card fail";
    }

    // Hatudu kaxote rezultadu
    resultBox.style.display = "block";
    
    // Smooth scroll tun ba kraik hodi haree rezultadu
    resultBox.scrollIntoView({ behavior: 'smooth' });
}
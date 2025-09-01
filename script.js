// Selecionando elementos DOM  
const startBtn = document.querySelector("#startBtn"),
    endBtn = document.querySelector("#endBtn"),
    prevNext = document.querySelectorAll(".prevNext"),
    numbers = document.querySelectorAll(".link");

let passoAtual = 0;

// Atualiza estados dos botões
const updateBtn = () => {
    endBtn.disabled = passoAtual === numbers.length - 1;
    prevNext[1].disabled = passoAtual === numbers.length - 1;
    startBtn.disabled = passoAtual === 0;
    prevNext[0].disabled = passoAtual === 0;
};

// Evento para os números
numbers.forEach((number, numIndex) => {
    number.addEventListener("click", (e) => {
        e.preventDefault();
        passoAtual = numIndex;
        document.querySelector(".active").classList.remove("active");
        number.classList.add("active");
        updateBtn();
    });
});

// Evento para prev/next
prevNext.forEach((button) => {
    button.addEventListener("click", (e) => {
        passoAtual += e.target.id === "next" ? 1 : -1;
        numbers.forEach((number, numIndex) => {
            number.classList.toggle("active", numIndex === passoAtual);
        });
        updateBtn();
    });
});

// Botão Start
startBtn.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    numbers[0].classList.add("active");
    passoAtual = 0;
    updateBtn();
});

// Botão End
endBtn.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    numbers[numbers.length - 1].classList.add("active");
    passoAtual = numbers.length - 1;
    updateBtn();
});
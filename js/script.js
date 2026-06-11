/* ==================================================
   AGRINHO 2026
   script.js - Parte 1
================================================== */

/* =========================
   ELEMENTOS
========================= */

const body = document.body;

const darkModeToggle =
document.getElementById("darkModeToggle");

const progressBar =
document.getElementById("progress-bar");

const backToTop =
document.getElementById("backToTop");

const phraseElement =
document.getElementById("dynamicPhrase");

const notificationContainer =
document.getElementById("notification-container");

/* =========================
   VARIÁVEIS GLOBAIS
========================= */

let sustainabilityScore = 0;

let quizScore = 0;

let userPreferences = {};

/* =========================
   MODO ESCURO
========================= */

function loadTheme() {

    const savedTheme =
    localStorage.getItem("theme");

    if(savedTheme === "dark"){

        body.classList.add("dark");

    }

}

loadTheme();

darkModeToggle.addEventListener(
    "click",
    () => {

        body.classList.toggle("dark");

        if(body.classList.contains("dark")){

            localStorage.setItem(
                "theme",
                "dark"
            );

        }else{

            localStorage.setItem(
                "theme",
                "light"
            );

        }

    }
);

/* =========================
   BARRA DE PROGRESSO
========================= */

function updateProgressBar(){

    const scrollTop =
    window.scrollY;

    const docHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

    const progress =
    (scrollTop / docHeight) * 100;

    progressBar.style.width =
    progress + "%";

}

window.addEventListener(
    "scroll",
    updateProgressBar
);

/* =========================
   BOTÃO TOPO
========================= */

window.addEventListener(
    "scroll",
    () => {

        if(window.scrollY > 500){

            backToTop.classList.add(
                "show"
            );

        }else{

            backToTop.classList.remove(
                "show"
            );

        }

    }
);

backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }
);

/* =========================
   NOTIFICAÇÕES
========================= */

function showNotification(
    message,
    type = "success"
){

    const notification =
    document.createElement("div");

    notification.classList.add(
        "notification",
        type
    );

    notification.textContent =
    message;

    notificationContainer.appendChild(
        notification
    );

    setTimeout(() => {

        notification.remove();

    },4000);

}

/* =========================
   FRASES INTELIGENTES
========================= */

function updateDynamicPhrase(){

    const hour =
    new Date().getHours();

    let phrase = "";

    if(hour < 12){

        phrase =
        "Bom dia! Cada árvore plantada hoje fortalece o agro sustentável de amanhã.";

    }
    else if(hour < 18){

        phrase =
        "Boa tarde! Tecnologia e sustentabilidade podem transformar o futuro do campo.";

    }
    else{

        phrase =
        "Boa noite! O cuidado com o meio ambiente hoje garante colheitas melhores amanhã.";

    }

    phraseElement.textContent =
    phrase;

}

updateDynamicPhrase();

/* =========================
   CONTADORES
========================= */

function animateCounter(
    id,
    target,
    duration
){

    const element =
    document.getElementById(id);

    let start = 0;

    const increment =
    target / (duration / 20);

    const timer =
    setInterval(() => {

        start += increment;

        if(start >= target){

            start = target;

            clearInterval(timer);

        }

        element.textContent =
        Math.floor(start)
        .toLocaleString();

    },20);

}

function startCounters(){

    animateCounter(
        "counterTrees",
        50000,
        2000
    );

    animateCounter(
        "counterEnergy",
        2500,
        2000
    );

    animateCounter(
        "counterWater",
        120000,
        2000
    );

}

let countersStarted = false;

window.addEventListener(
    "scroll",
    () => {

        const stats =
        document.querySelector(".stats");

        if(!stats) return;

        const position =
        stats.getBoundingClientRect().top;

        if(
            position <
            window.innerHeight - 100 &&
            !countersStarted
        ){

            countersStarted = true;

            startCounters();

        }

    }
);

/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
document.querySelectorAll(
    ".reveal"
);

function revealOnScroll(){

    revealElements.forEach(
        element => {

            const position =
            element.getBoundingClientRect().top;

            if(
                position <
                window.innerHeight - 120
            ){

                element.classList.add(
                    "active"
                );

            }

        }
    );

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

/* =========================
   EVENTO DE BOAS-VINDAS
========================= */

window.addEventListener(
    "load",
    () => {

        setTimeout(() => {

            showNotification(
                "Bem-vindo ao Agro Forte, Futuro Sustentável!",
                "success"
            );

        },1000);

    }
);

/* =========================
   EXEMPLO DE ALTERAÇÃO DOM
========================= */

const heroTitle =
document.querySelector(
    ".hero-content h1"
);

heroTitle.addEventListener(
    "mouseover",
    () => {

        heroTitle.classList.add(
            "fade-up"
        );

    }
);


/* ==================================================
   SCRIPT.JS - PARTE 2
   Simulador Sustentável + Quiz
================================================== */

/* =========================
   SIMULADOR SUSTENTÁVEL
========================= */

const treesInput =
document.getElementById("trees");

const solarInput =
document.getElementById("solar");

const wasteInput =
document.getElementById("waste");

const calculateBtn =
document.getElementById("calculateBtn");

const scoreResult =
document.getElementById("scoreResult");

function calculateSustainability(){

    const trees =
    Number(treesInput.value);

    const solar =
    Number(solarInput.value);

    const waste =
    Number(wasteInput.value);

    sustainabilityScore =
        (trees * 0.1)
        + (solar * 2)
        + (waste * 2);

    let classification = "";

    if(sustainabilityScore >= 300){

        classification =
        "🌎 Excelente sustentabilidade!";

    }
    else if(sustainabilityScore >= 180){

        classification =
        "🌱 Bom nível de sustentabilidade.";

    }
    else{

        classification =
        "⚠️ Há espaço para melhorias.";

    }

    scoreResult.innerHTML = `
        <h3>${classification}</h3>
        <p>Pontuação: ${Math.floor(sustainabilityScore)}</p>
    `;

    showNotification(
        "Pontuação calculada com sucesso!",
        "success"
    );

}

calculateBtn.addEventListener(
    "click",
    calculateSustainability
);

/* =========================
   QUIZ
========================= */

const quizQuestions = [

{
question:
"Qual prática ajuda a preservar o solo?",

options:[
"Queimadas",
"Rotação de culturas",
"Desmatamento",
"Poluição"
],

answer:1
},

{
question:
"Qual energia é renovável?",

options:[
"Carvão",
"Petróleo",
"Solar",
"Diesel"
],

answer:2
},

{
question:
"Qual tecnologia monitora plantações do alto?",

options:[
"Drones",
"Tratores",
"Arados",
"Enxadas"
],

answer:0
},

{
question:
"Qual recurso deve ser usado de forma consciente?",

options:[
"Água",
"Lixo",
"Poluição",
"Fumaça"
],

answer:0
},

{
question:
"O que reduz desperdícios na produção agrícola?",

options:[
"Planejamento",
"Queimadas",
"Desmatamento",
"Poluição"
],

answer:0
},

{
question:
"O que é agricultura sustentável?",

options:[
"Produção sem cuidado ambiental",
"Produção equilibrada",
"Destruição da vegetação",
"Uso excessivo de recursos"
],

answer:1
},

{
question:
"Qual tecnologia melhora a irrigação?",

options:[
"Irrigação inteligente",
"Desmatamento",
"Queimada",
"Arado manual"
],

answer:0
},

{
question:
"O plantio de árvores contribui para:",

options:[
"Aumentar emissões",
"Preservação ambiental",
"Poluição",
"Desperdício"
],

answer:1
},

{
question:
"A agricultura de precisão utiliza:",

options:[
"Dados e tecnologia",
"Somente força manual",
"Nenhum planejamento",
"Desmatamento"
],

answer:0
},

{
question:
"O equilíbrio entre produção e meio ambiente é:",

options:[
"Desnecessário",
"Importante",
"Impossível",
"Irrelevante"
],

answer:1
}

];

/* =========================
   GERAR QUIZ DINAMICAMENTE
========================= */

const quizContainer =
document.getElementById(
    "quizContainer"
);

function renderQuiz(){

    quizQuestions.forEach(
        (question,index) => {

            const questionElement =
            document.createElement(
                "div"
            );

            questionElement.classList.add(
                "quiz-question"
            );

            let optionsHTML = "";

            question.options.forEach(
                (option,optionIndex) => {

                    optionsHTML += `
                    <label>
                        <input
                            type="radio"
                            name="q${index}"
                            value="${optionIndex}"
                        >
                        ${option}
                    </label>
                    `;

                }
            );

            questionElement.innerHTML = `
                <h3>
                    ${index + 1}.
                    ${question.question}
                </h3>

                ${optionsHTML}
            `;

            quizContainer.appendChild(
                questionElement
            );

        }
    );

}

renderQuiz();

/* =========================
   CORREÇÃO QUIZ
========================= */

const quizForm =
document.getElementById(
    "quizForm"
);

const quizResult =
document.getElementById(
    "quizResult"
);

quizForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        quizScore = 0;

        quizQuestions.forEach(
            (question,index) => {

                const selected =
                document.querySelector(
                    `input[name="q${index}"]:checked`
                );

                if(
                    selected &&
                    Number(selected.value)
                    === question.answer
                ){

                    quizScore++;

                }

            }
        );

        displayQuizResult();

    }
);

/* =========================
   RESULTADO PERSONALIZADO
========================= */

function displayQuizResult(){

    let message = "";

    let className = "";

    if(quizScore >= 9){

        message =
        "🏆 Você domina os conceitos da sustentabilidade!";

        className =
        "quiz-excellent";

    }
    else if(quizScore >= 6){

        message =
        "🌱 Bom conhecimento sobre sustentabilidade.";

        className =
        "quiz-good";

    }
    else{

        message =
        "📚 Continue aprendendo sobre agro sustentável.";

        className =
        "quiz-improve";

    }

    quizResult.className =
    className;

    quizResult.innerHTML = `
        <h3>${message}</h3>

        <p>
            Acertos:
            ${quizScore}
            de
            ${quizQuestions.length}
        </p>
    `;

    showNotification(
        "Quiz concluído!",
        "success"
    );

}

/* =========================
   INPUT EVENT
========================= */

[
treesInput,
solarInput,
wasteInput
].forEach(input => {

    input.addEventListener(
        "input",
        () => {

            userPreferences[
                input.id
            ] = input.value;

        }
    );

});



/* ==================================================
   SCRIPT.JS - PARTE 3
   FAQ, Galeria, Formulário e Extras
================================================== */

/* =========================
   FAQ EXPANSÍVEL
========================= */

const faqQuestions =
document.querySelectorAll(
    ".faq-question"
);

faqQuestions.forEach(question => {

    question.addEventListener(
        "click",
        () => {

            const item =
            question.parentElement;

            item.classList.toggle(
                "active"
            );

        }
    );

});

/* =========================
   FILTRO DE GALERIA
========================= */

const filterButtons =
document.querySelectorAll(
    ".gallery-filter button"
);

const galleryCards =
document.querySelectorAll(
    ".gallery-card"
);

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const filter =
            button.dataset.filter;

            galleryCards.forEach(card => {

                if(
                    filter === "all"
                ){

                    card.classList.remove(
                        "hide"
                    );

                    return;

                }

                if(
                    card.classList.contains(
                        filter
                    )
                ){

                    card.classList.remove(
                        "hide"
                    );

                }else{

                    card.classList.add(
                        "hide"
                    );

                }

            });

        }
    );

});

/* =========================
   FORMULÁRIO
========================= */

const contactForm =
document.getElementById(
    "contactForm"
);

const nameInput =
document.getElementById(
    "name"
);

const cityInput =
document.getElementById(
    "city"
);

const opinionInput =
document.getElementById(
    "opinion"
);

/* =========================
   VALIDAÇÃO
========================= */

function validateForm(){

    const name =
    nameInput.value.trim();

    const city =
    cityInput.value.trim();

    const opinion =
    opinionInput.value.trim();

    if(name.length < 3){

        showNotification(
            "Nome inválido.",
            "error"
        );

        return false;

    }

    if(city.length < 2){

        showNotification(
            "Cidade inválida.",
            "error"
        );

        return false;

    }

    if(opinion.length < 15){

        showNotification(
            "Escreva uma opinião mais completa.",
            "warning"
        );

        return false;

    }

    return true;

}

/* =========================
   SUBMIT
========================= */

contactForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        if(!validateForm()){

            return;

        }

        createThankYouCard();

        contactForm.reset();

        showNotification(
            "Mensagem enviada com sucesso!",
            "success"
        );

    }
);

/* =========================
   CRIAÇÃO DINÂMICA DOM
========================= */

function createThankYouCard(){

    const card =
    document.createElement(
        "div"
    );

    card.classList.add(
        "card"
    );

    card.style.marginTop =
    "2rem";

    card.innerHTML = `
        <h3>Obrigado!</h3>

        <p>
            Sua opinião é importante para
            construirmos um futuro mais sustentável.
        </p>
    `;

    contactForm.parentElement.appendChild(
        card
    );

    setTimeout(() => {

        card.remove();

    },5000);

}

/* =========================
   SALVAR PREFERÊNCIAS
========================= */

function savePreferences(){

    localStorage.setItem(
        "userPreferences",
        JSON.stringify(
            userPreferences
        )
    );

}

function loadPreferences(){

    const saved =
    localStorage.getItem(
        "userPreferences"
    );

    if(!saved) return;

    userPreferences =
    JSON.parse(saved);

}

loadPreferences();

/* =========================
   SALVAR AUTOMATICAMENTE
========================= */

window.addEventListener(
    "beforeunload",
    savePreferences
);

/* =========================
   INPUT EVENTS
========================= */

[
nameInput,
cityInput,
opinionInput
].forEach(input => {

    input.addEventListener(
        "input",
        () => {

            input.style.borderColor =
            "#4caf50";

        }
    );

});

/* =========================
   MOUSEOVER CARDS
========================= */

const cards =
document.querySelectorAll(
    ".card"
);

cards.forEach(card => {

    card.addEventListener(
        "mouseover",
        () => {

            card.style.transform =
            "translateY(-8px)";

        }
    );

    card.addEventListener(
        "mouseout",
        () => {

            card.style.transform =
            "";

        }
    );

});

/* =========================
   CRIAR ELEMENTOS DINÂMICOS
========================= */

function createEnvironmentalTip(){

    const tips = [

        "🌳 Plante uma árvore sempre que possível.",

        "💧 Economize água diariamente.",

        "♻️ Separe resíduos recicláveis.",

        "☀️ Utilize fontes renováveis de energia.",

        "🚜 Valorize práticas agrícolas sustentáveis."

    ];

    const randomTip =
    tips[
        Math.floor(
            Math.random() *
            tips.length
        )
    ];

    const tipElement =
    document.createElement(
        "div"
    );

    tipElement.classList.add(
        "notification",
        "success"
    );

    tipElement.textContent =
    randomTip;

    notificationContainer.appendChild(
        tipElement
    );

    setTimeout(() => {

        tipElement.remove();

    },5000);

}

/* =========================
   DICA AUTOMÁTICA
========================= */

setInterval(
    createEnvironmentalTip,
    30000
);

/* =========================
   OBSERVER
========================= */

const observer =
new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if(
                entry.isIntersecting
            ){

                entry.target.classList.add(
                    "active"
                );

            }

        });

    },
    {
        threshold:0.15
    }
);

document
.querySelectorAll(
    ".reveal"
)
.forEach(element => {

    observer.observe(
        element
    );

});

/* =========================
   INFORMAÇÕES DO USUÁRIO
========================= */

console.log(
    "Projeto Agrinho 2026 carregado."
);

console.log(
    "Preferências:",
    userPreferences
);

/* =========================
   MENSAGEM FINAL
========================= */

showNotification(
    "Explore todas as seções do projeto!",
    "success"
);


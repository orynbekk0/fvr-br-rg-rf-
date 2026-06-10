document.addEventListener("DOMContentLoaded", () => {
    initTeamButtons();
    updateMentorUI();
});

// =======================
// MENTORS
// =======================

function initTeamButtons() {

    const cards = document.querySelectorAll(".team-card");

    cards.forEach(card => {

        const mentorName =
            card.querySelector("h3")?.textContent;

        const button =
            card.querySelector("button");

        if (!mentorName || !button) return;

        button.innerText = "Choose Mentor";

        button.addEventListener("click", () => {

            localStorage.setItem(
                "selectedMentor",
                mentorName
            );

            alert(
                mentorName + " selected as your mentor"
            );

            updateMentorUI();

        });

    });

}

function updateMentorUI() {

    const mentorBox =
        document.getElementById("current-mentor");

    if (!mentorBox) return;

    const mentor =
        localStorage.getItem("selectedMentor");

    if (mentor) {

        mentorBox.innerText =
            "🎓 Your Mentor: " + mentor;

    } else {

        mentorBox.innerText =
            "No mentor selected";

    }

}

// =======================
// AI ESSAY ANALYZER
// =======================

function analyzeEssay() {
    const text =
        document.getElementById("essayInput").value;

    if (!text.trim()) {

        alert("Write your essay first");
        return;

    }

    const words =
        text.trim().split(/\s+/).length;
    if (words < 250) {
        alert(
            `Only ${words} words. IELTS recommends at least 250 words.`
        );
    }

    const sentences =
        text.split(/[.!?]+/).filter(Boolean).length;

    const uniqueWords =
        new Set(
            text.toLowerCase().match(/\b\w+\b/g) || []
        ).size;

    let grammar = 6;
    let vocab = 6;
    let coherence = 6;
    // Grammar score

    if (sentences >= 5)
        grammar += 1;

    if (words >= 150)
        grammar += 1;

    if (words >= 250)
        grammar += 1;

    // Vocabulary score

    if (uniqueWords >= 50)
        vocab += 1;

    if (uniqueWords >= 100)
        vocab += 1;

    if (uniqueWords >= 150)
        vocab += 1;

    // Coherence score

    if (sentences >= 8)
        coherence += 1;

    if (words >= 200)
        coherence += 1;

    if (words >= 300)
        coherence += 1;

    grammar = Math.min(grammar, 9);
    vocab = Math.min(vocab, 9);
    coherence = Math.min(coherence, 9);

    const overall =
        (
            grammar +
            vocab +
            coherence
        ) / 3;

    document.getElementById(
        "overall-band"
    ).innerText =
        overall.toFixed(1);

    document.getElementById(
        "grammar-score"
    ).innerText =
        grammar.toFixed(1);

    document.getElementById(
        "vocab-score"
    ).innerText =
        vocab.toFixed(1);

    document.getElementById(
        "coherence-score"
    ).innerText =
        coherence.toFixed(1);
    let level = "Intermediate";

    if (overall >= 8)
        level = "Advanced";
    else if (overall >= 7)
        level = "Upper Intermediate";

    document.getElementById("level").innerText = level;
    const suggestions = [];

    if (grammar < 7)
        suggestions.push("Improve grammar accuracy.");

    if (vocab < 7)
        suggestions.push("Use more advanced vocabulary.");

    if (coherence < 7)
        suggestions.push("Use more linking words.");

    document.getElementById("suggestions").innerHTML =
        suggestions.map(item => `<li>${item}</li>`).join("");

    document.getElementById(
        "ai-results"
    ).classList.remove("hidden");
    let essays =
        parseInt(
            localStorage.getItem("essays")
        ) || 0;

    essays++;

    localStorage.setItem(
        "essays",
        essays
    );

}

// =======================
// NAVIGATION
// =======================

function openSection(id) {

    document
        .querySelectorAll(".page")
        .forEach(page => {
            page.classList.add("hidden");
        });

    const target =
        document.getElementById(id);

    if (target) {

        target.classList.remove("hidden");

        target.scrollIntoView({
            behavior: "smooth"
        });

    }

}

// =======================
// REGISTER
// =======================

function register() {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    if (!email || !password) {

        alert(
            "Enter email and password"
        );

        return;
    }

    localStorage.setItem(
        "user",
        JSON.stringify({
            email,
            password
        })
    );

    localStorage.setItem(
        "userName",
        email
    );

    window.location.href =
        "profile.html";

}

// =======================
// LOGIN
// =======================

function login() {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );

    if (
        user &&
        user.email === email &&
        user.password === password
    ) {

        window.location.href = "profile.html";

    } else {

        alert("Wrong email or password");

    }

}
function selectMentor(button) {

    document
        .querySelectorAll(".team-card")
        .forEach(card => {
            card.classList.remove("selected-mentor");
        });

    const card =
        button.closest(".team-card");

    card.classList.add("selected-mentor");

    const photo =
        card.querySelector("img").src;

    const name =
        card.querySelector("h3").innerText;

    const role =
        card.querySelector("span").innerText;

    const rating =
        card.querySelector(".mentor-rating").innerText;

    const price =
        card.querySelector(".mentor-price").innerText;

    document.getElementById("mentor-photo").src = photo;

    document.getElementById("mentor-name").innerText = name;

    document.getElementById("mentor-role").innerText = role;

    document.getElementById("mentor-rating-profile").innerText = rating;

    document.getElementById("mentor-price-profile").innerText = price;

    document.getElementById("current-mentor").innerText =
        "🎓 Your Mentor: " + name;

}
function startSpeaking() {

    const recognition =
        new webkitSpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = function (event) {

        const text =
            event.results[0][0].transcript;

        document.getElementById(
            "speech-result"
        ).innerText = text;

    };

}
function checkTest() {

    let score = 0;

    if (document.querySelector('input[name="q1"]:checked')?.value === "b") score++;
    if (document.querySelector('input[name="q2"]:checked')?.value === "c") score++;
    if (document.querySelector('input[name="q3"]:checked')?.value === "true") score++;
    if (document.querySelector('input[name="q4"]:checked')?.value === "c") score++;
    if (document.querySelector('input[name="q5"]:checked')?.value === "b") score++;

    if (document.querySelector('input[name="q6"]:checked')?.value === "a") score++;
    if (document.querySelector('input[name="q7"]:checked')?.value === "a") score++;
    if (document.querySelector('input[name="q8"]:checked')?.value === "a") score++;
    if (document.querySelector('input[name="q9"]:checked')?.value === "a") score++;
    if (document.querySelector('input[name="q10"]:checked')?.value === "a") score++;

    document.getElementById("result").innerHTML =
        `Band Score: ${score}/10`;

}
const essayInput = document.getElementById("essayInput");
if (essayInput) {

    essayInput.addEventListener("input", () => {

        const words =
            essayInput.value
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .length;

        const counter =
            document.getElementById("word-counter");

        if (counter) {
            counter.innerText =
                "Words: " + words;
        }

    });

}
const questions = [
    "Describe your hometown.",
    "Describe your favorite teacher.",
    "Describe a memorable trip.",
    "Describe your dream job.",
    "Describe your best friend.",
    "Describe a famous person you admire."
];

let currentQuestion = 0;

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion >= questions.length) {
        currentQuestion = 0;
    }

    document.getElementById(
        "speaking-question"
    ).innerText =
        questions[currentQuestion];
}
let time = 60 * 60; // 60 минут

function updateTimer() {

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    seconds = seconds < 10
        ? "0" + seconds
        : seconds;

    const timerEl =
        document.getElementById("timer");

    if (timerEl) {
        timerEl.innerText =
            `${minutes}:${seconds}`;
    }

    if (time > 0) {
        time--;
    } else {
        clearInterval(timerInterval);
        alert("Time is up!");
        checkTest();
    }

}
const featuresBtn = document.getElementById("featuresBtn");
const features = document.getElementById("features");

if (featuresBtn && features) {
    featuresBtn.addEventListener("click", () => {
        features.scrollIntoView({
            behavior: "smooth"
        });
    });
}
function addMessage(text, type) {
    const div = document.createElement("div");
    div.classList.add("msg", type);
    div.textContent = text;
    document.getElementById("chat").appendChild(div);
    document.getElementById("chat").scrollTop = 999999;
}

function botReply(userText) {
    let reply = "I am AI assistant 🤖";

    if (userText.toLowerCase().includes("ielts")) {
        reply = "Focus on writing + vocabulary. You can reach Band 7 🚀";
    } else if (userText.toLowerCase().includes("score")) {
        reply = "Your progress is improving 📈 Keep going!";
    } else {
        reply = "Interesting! Tell me more.";
    }

    setTimeout(() => addMessage(reply, "bot"), 500);
}

function sendMessage() {
    const input = document.getElementById("input");
    const text = input.value;
    if (!text) return;

    addMessage(text, "user");
    botReply(text);

    input.value = "";
}
function botReply(text) {
    let reply;
    const msg = text.toLowerCase();

    const answers = {
        hello: [
            "Hi 👋",
            "Hello! How are you?",
            "Hey 😄 what’s up?"
        ],
        more: [
            "Sure 👍 tell me more",
            "What exactly do you want to know?",
            "Ok, give me details"
        ],
        help: [
            "I can help you with anything 🙂",
            "Tell me your problem",
            "What do you need help with?"
        ],
        default: [
            "Interesting 🤔 tell me more",
            "I need more details",
            "Can you explain a bit more?",
            "Okay 👍 continue"
        ]
    };

    let list;

    if (msg.includes("hello")) list = answers.hello;
    else if (msg.includes("more")) list = answers.more;
    else if (msg.includes("help")) list = answers.help;
    else list = answers.default;

    reply = list[Math.floor(Math.random() * list.length)];

    chat.innerHTML += `<div class="bot">${reply}</div>`;
}
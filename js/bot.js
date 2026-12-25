document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("care-bot-toggle");
    const closeBtn = document.getElementById("care-bot-close");
    const botWindow = document.getElementById("care-bot-window");
    const messagesEl = document.getElementById("care-bot-messages");
    const form = document.getElementById("care-bot-form");
    const input = document.getElementById("care-bot-input");
    const quickButtons = document.querySelectorAll(".bot-quick-replies button");

    let greeted = false;

    const knowledgeBase = [
        {
            keys: ["hi", "hello", "hey", "vanakkam"],
            reply: "Vanakkam! I'm Alwin's Digital Archive Assistant. Ask me about <strong>Projects</strong>, <strong>Vidlyra</strong>, <strong>Tech Stack</strong>, or <strong>Contact</strong> details."
        },
        {
            keys: ["project", "apps", "build", "portfolio"],
            reply: "Alwin has 9+ active projects including:<br>• Vidlyra Universe Awards 2026<br>• QuillFlow (AI Writing Studio)<br>• LYRA Voice Assistant<br>• REX Media Player<br>• HARVI MAP<br>• Vidlyra Chat<br>• Zaara Fitness App<br>• When Sakura Meets the Storm<br>• Digital Archive Portfolio"
        },
        {
            keys: ["vidlyra", "story", "sakura", "awards"],
            reply: "<strong>Vidlyra</strong> is Alwin's creative storytelling brand focused on anime-inspired fantasy/sci-fi stories (like <em>When Sakura Meets the Storm</em>), light novels, and web experiences like the <strong>Vidlyra Universe Awards 2026</strong>."
        },
        {
            keys: ["chat", "call", "webrtc", "supabase"],
            reply: "<strong>Vidlyra Chat</strong> is a custom Android chat &amp; calling app powered by Supabase, Firebase Cloud Messaging (FCM), and WebRTC."
        },
        {
            keys: ["zaara", "fitness", "workout", "run"],
            reply: "<strong>Zaara Fitness App</strong> is Alwin's fitness tracking app built to log workouts and monitor daily training goals."
        },
        {
            keys: ["lyra", "voice", "assistant"],
            reply: "<strong>LYRA</strong> is a Kotlin Android voice assistant featuring 'Hey Lyra' wake-word detection, device controls, and streaming Gemini API responses."
        },
        {
            keys: ["rex", "media", "player", "video"],
            reply: "<strong>REX</strong> is a native Android media player built with Kotlin, Jetpack Compose, Media3 ExoPlayer, LibVLC, NewPipeExtractor, and Google Cast."
        },
        {
            keys: ["harvi", "map", "navigation"],
            reply: "<strong>HARVI MAP</strong> is a Kotlin &amp; Jetpack Compose Android walking navigation and location app."
        },
        {
            keys: ["quill", "quillflow", "writing"],
            reply: "<strong>QuillFlow</strong> is a zero-cost AI writing studio featuring Paraphraser modes, Grammar Checker, Summarizer, and Gemini API key rollover."
        },
        {
            keys: ["skill", "tech", "stack", "learn"],
            reply: "Alwin works with <strong>HTML, CSS, JavaScript, Kotlin, Jetpack Compose, Flutter, Firebase, Supabase, WebRTC, Git/GitHub, and Gemini API</strong>."
        },
        {
    keys: ["contact", "email", "github", "linkedin", "location", "hire"],
    reply: "Reach out to Alwin:<br>📧 <a href='mailto:allwina060@gmail.com'>allwina060@gmail.com</a><br>🐙 <a href='https://github.com/Akshadow143' target='_blank' rel='noopener noreferrer'>github.com/Akshadow143</a><br>💼 <a href='https://in.linkedin.com/in/alwin-dison-r-245772371' target='_blank' rel='noopener noreferrer'>LinkedIn Profile</a><br>📍 Tiruppur, Tamil Nadu, India"
}
    ];

    function addMessage(text, sender = "bot") {
        const div = document.createElement("div");
        div.className = `bot-msg ${sender}`;
        div.innerHTML = text;
        messagesEl.appendChild(div);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function getBotReply(query) {
        const lower = query.toLowerCase();
        for (const item of knowledgeBase) {
            if (item.keys.some((k) => lower.includes(k))) {
                return item.reply;
            }
        }
        return "Good question! I don't have details on that yet. Try asking about <strong>projects</strong>, <strong>skills</strong>, <strong>Vidlyra</strong>, or <strong>contact</strong> info.";
    }

    function handleQuery(text) {
        const clean = text.trim();
        if (!clean) return;
        addMessage(clean, "user");
        setTimeout(() => {
            addMessage(getBotReply(clean), "bot");
        }, 300);
    }

    toggleBtn.addEventListener("click", () => {
        botWindow.classList.toggle("hidden");
        if (!greeted) {
            addMessage("SYSTEM ONLINE. Hi! I'm Alwin's Care Bot. How can I help you explore this archive?", "bot");
            greeted = true;
        }
        input.focus();
    });

    closeBtn.addEventListener("click", () => {
        botWindow.classList.add("hidden");
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        handleQuery(input.value);
        input.value = "";
    });

    quickButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            handleQuery(btn.dataset.q);
        });
    });
});

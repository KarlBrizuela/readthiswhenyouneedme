
lucide.createIcons();



const hugcount = document.getElementById("hug-count");
const emergencyhug = document.querySelector(".emergencyhug");
const hugclose = document.getElementById("hugclose");
const hugmodal = document.getElementById("hugmodal");
const oknow = document.getElementById("oknow");
const anothersqueeze = document.getElementById("anothersqueeze");

const envelopecontainer = document.querySelector("#envelopeContainer");

const letterimage = document.getElementById("letterimage");
const letterEmoji = document.getElementById("letterEmoji");
const letterCategory = document.getElementById("letterCategory");
const letterTitle = document.getElementById("letterTitle");
const letterBody = document.getElementById("letterBody");

const letterModal = document.getElementById("letterModal");
const letterClose = document.getElementById("letterClose");
const closeEnvelopeBtn = document.getElementById("closeEnvelopeBtn");

const envelopeSearch = document.getElementById("envelopeSearch");
const envelopeFilters = document.getElementById("envelopeFilters");
const envelopeCount = document.getElementById("envelopeCount");
const clearSearch = document.getElementById("clearSearch");
const resetFilters = document.getElementById("resetFilters");




let count = 0;

let allLetters = [];

let activeFilter = "all";




const backgroundMusic = new Audio();

backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

const playLetterMusic = (musicPath) => {

    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;

    backgroundMusic.src = musicPath;
    backgroundMusic.load();

    backgroundMusic.play().catch((error) => {
        console.error("Unable to play music:", error);
    });

};

const stopLetterMusic = () => {

    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;

};




const createHugParticles = (element, particleClass, xProperty, yProperty) => {

    const icons = ["💕", "✨", "💗", "🌸", "💖", "⭐"];

    for (let i = 0; i < 20; i++) {

        const particle = document.createElement("span");

        particle.classList.add(particleClass);

        particle.textContent =
            icons[Math.floor(Math.random() * icons.length)];

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 120 + 50;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.style.setProperty(xProperty, `${x}px`);
        particle.style.setProperty(yProperty, `${y}px`);

        element.appendChild(particle);

        particle.addEventListener("animationend", () => {
            particle.remove();
        });

    }

};




emergencyhug.addEventListener("click", () => {

    hugmodal.classList.add("active");

    count++;

    hugcount.textContent = count;

    createHugParticles(
        emergencyhug,
        "particle",
        "--x",
        "--y"
    );

});


hugclose.addEventListener("click", () => {

    hugmodal.classList.remove("active");

});


oknow.addEventListener("click", () => {

    hugmodal.classList.remove("active");

});


anothersqueeze.addEventListener("click", () => {

    count++;

    hugcount.textContent = count;

    createHugParticles(
        anothersqueeze,
        "hug",
        "--hor",
        "--ver"
    );

});




const fallbackLetters = [
    {
        "id": 1,
        "category": "happy",
        "title": "When You're Happy",
        "emoji": "😊",
        "color": "#fff0f3",
        "message": "Hi, Baby ko! ❤️\n\nIf you're reading this, I hope you're having one of those days where everything feels right. Maybe something good happened, you achieved something you've been working hard for, or maybe you're just genuinely happy today.\n\nWhatever the reason is, I want you to know that I'm happy for you too. Seeing you smile, hearing you laugh, and knowing that your heart is at peace are some of my favorite things in this world.\n\nI hope you never feel guilty about being happy, never hold back your laughter, and never forget to enjoy the little things in life.\n\nI wish I could be beside you right now, hugging you tightly and celebrating whatever made you smile today.\n\nAnd please remember, Love, I don't just want to be there when you're sad. I want to be there during your happiest moments, too. I want to celebrate your wins, listen to your stories, and make even the simplest days feel special.\n\nYou deserve all the happiness in this world.\n\nI love you so much! Enjoy your day, my Love. Mwaaa! 💗",
        "image": "images/photo/happy.jpg",
        "music": "data/music/vivalavida.mp3"
    },
    {
        "id": 2,
        "category": "sad",
        "title": "When You're Sad",
        "emoji": "🥺",
        "color": "#eef2ff",
        "message": "Hi, Baby ko.\n\nI wish I could be there right now to hug you, wipe away your tears, and remind you that everything will be okay. I know there are days when things feel heavy, when you don't feel like smiling, and when you can't even explain why you're sad. And that's okay, my love.\n\nYou don't always have to be happy. You don't have to pretend that everything is fine just to make everyone else comfortable. You are allowed to cry, to feel tired, and to have bad days. Please remember that having a difficult day doesn't make you any less amazing.\n\nIf I could, I'd take away all the things that make you sad. But since I can't always do that, I hope you let me be the person you can run to whenever life gets too overwhelming.\n\nYou don't have to face everything alone. You can tell me what's bothering you, cry on my shoulder, or simply sit beside me without saying anything. I'll still choose to stay.\n\nAnd please, never forget how precious you are to me. Even on days when you don't feel beautiful, strong, or enough, I hope you see yourself through my eyes.\n\nI love you on your happiest days, but I also love you on your saddest ones. Nothing about your bad days will ever make me love you less.\n\nSo take a deep breath, my love. Rest if you need to. Cry if you want to. And whenever you're ready, I'll be right here, cheering for you and reminding you that you're never alone.\n\nSending you the biggest hug in the world. I love you always. ❤️\n\nLove,\nYour favorite person. ♡",
        "image": "images/photo/sad.jpg",
        "music": "data/music/nobody.mp3"
    },
    {
        "id": 3,
        "category": "inlove",
        "title": "When You're In Love With Me",
        "emoji": "🥰",
        "color": "#fff0f5",
        "message": "Hi, Love!\n\nSo, you're in love with me, huh? Hehehe. I hope you know that I'm the luckiest person because I get to be loved by someone as wonderful as you.\n\nSometimes I wonder how I got so lucky to have you in my life. Out of all the people in this world, somehow, we found each other. And if I had to choose all over again, I'd still choose you. No second thoughts, no hesitation.\n\nI love the little things about you. Your smile, your laugh, the way you talk, the way you get excited about something, and even the little things you probably don't notice about yourself. I swear, even the simplest moments become special when they're with you.\n\nYou make ordinary days feel extraordinary. Just seeing your name pop up on my phone can make me smile like an idiot. Sometimes, I catch myself thinking about you for no reason at all. I guess that's what happens when someone becomes your favorite person.\n\nI want you to know that I'm not just in love with the happy and beautiful parts of you. I'm in love with all of you. Your flaws, your imperfections, your random thoughts, your silly moments, and everything that makes you who you are.\n\nI don't promise that every day will be perfect, but I promise to keep choosing you. I want to grow with you, experience new things with you, laugh with you, and make more memories that we'll look back on someday.\n\nAnd if you ever wonder how much I love you, just remember this: I don't just want you in my good days. I want you in my ordinary days, difficult days, and all the little moments in between.\n\nI'm happy that it's you, Love. It's always going to be you.\n\nI love you endlessly, my favorite girl. ❤️\n\nForever yours. ♡",
        "image": "images/photo/inlove.jpg",
        "music": "data/music/red.mp3"
    },
    {
        "id": 4,
        "category": "insecurity",
        "title": "When You're Feeling Insecure",
        "emoji": "🥺",
        "color": "#fff7ed",
        "message": "Hi, my Love!\n\nI know there are times when you look at yourself and see things you wish you could change. Maybe you compare yourself to other girls, question your beauty, or feel like you're not good enough. And I wish I could let you borrow my eyes for just a moment so you could see how beautiful you are to me.\n\nI hope you know that you never have to compete with anyone. You don't have to look like someone else, act like someone else, or change yourself just to feel worthy of love. You're already someone worth loving, exactly as you are.\n\nI love your smile, your eyes, your little imperfections, and even the things you sometimes feel insecure about. The things you overthink might be the very things I find adorable about you.\n\nPlease don't be too hard on yourself, okay? You deserve the same kindness and love that you so freely give to others. Don't let one bad mirror day, one unflattering picture, or one negative thought make you forget how special you are.\n\nAnd Love, I want you to remember that my love for you isn't based on how you look on your best days. You don't need to be pretty all the time, dress up for me, or always have everything together. You can show me your messy hair, sleepy face, no-makeup days, and all your imperfect moments. I'll still look at you with the same loving eyes.\n\nI wish I could hug you whenever you start doubting yourself and whisper, \"Baby, you're enough. You've always been enough for me.\"\n\nSo please, don't compare your beauty to someone else's. There's no one else I'd rather have. I don't want a different girl. I want you. The real you, with all your little quirks, flaws, and everything in between.\n\nIf you ever forget how beautiful you are, let me remind you. If you ever doubt your worth, let me remind you how much you mean to me. And if you ever feel like you're not enough, remember that you never have to be perfect to be loved by me.\n\nI love you, my beautiful girl. Always. ❤️\n\nYour biggest admirer,\nYour favorite person. ♡",
        "image": "images/photo/insecurity.jpg",
        "music": "data/music/whosays.mp3"
    }
];

const loadEnvelopes = async () => {

    try {

        const response = await fetch("./data/letters.json");

        if (!response.ok) {
            throw new Error("Failed to load letters.");
        }

        allLetters = await response.json();

        renderEnvelopes();

    } catch (error) {

        console.warn("Envelope Fetch Warning (using fallback letters for local file access):", error);

        // Fallback to local letters when opened via file:// protocol
        allLetters = fallbackLetters;

        renderEnvelopes();

    }

};




const renderEnvelopes = () => {

    const searchValue = envelopeSearch.value
        .toLowerCase()
        .trim();


    const filteredLetters = allLetters.filter((letter) => {

        const category = letter.category.toLowerCase();
        const title = letter.title.toLowerCase();
        const message = letter.message.toLowerCase();


        const matchesSearch =
            category.includes(searchValue) ||
            title.includes(searchValue) ||
            message.includes(searchValue);


        const matchesCategory =
            activeFilter === "all" ||
            category === activeFilter.toLowerCase();

        return matchesSearch && matchesCategory;

    });


    envelopecontainer.innerHTML = "";


    envelopeCount.textContent =
        `Showing ${filteredLetters.length} of ${allLetters.length} Letters`;


    if (filteredLetters.length === 0) {

        envelopecontainer.innerHTML = `
            <div class="no-envelopes">
                <span>💌</span>
                <h3>No letters found</h3>
                <p>Maybe try searching for something else?</p>
            </div>
        `;

        return;

    }


    filteredLetters.forEach((letter) => {

        const envelopedCard = document.createElement("div");

        envelopedCard.classList.add("envelope-card");

        envelopedCard.style.background = letter.color;

        envelopedCard.innerHTML = `
            <div class="envelope-emoji">
                ${letter.emoji}
            </div>

            <div class="envelope-icon">
                💌
            </div>

            <h3>${letter.category}</h3>

            <p>${letter.title}</p>

            <span class="envelope-label">
                Open Me
            </span>
        `;


        

        envelopedCard.addEventListener("click", () => {

           

            letterimage.src = letter.image;

            // letterEmoji.textContent = letter.emoji;

            // letterCategory.textContent = letter.category;

            letterTitle.textContent = letter.title;

            letterBody.textContent = letter.message;


          

            letterModal.classList.add("active");
            lucide.createIcons();


            

            if (letter.music) {

                playLetterMusic(letter.music);

            } else {

                stopLetterMusic();

            }

        });


        envelopecontainer.appendChild(envelopedCard);

    });

};



envelopeSearch.addEventListener("input", () => {

    renderEnvelopes();

});




envelopeFilters.addEventListener("click", (event) => {

    const button = event.target.closest(".filter-btn");

    if (!button) return;

    activeFilter = button.dataset.filter.toLowerCase();


    document.querySelectorAll(".filter-btn").forEach((btn) => {

        btn.classList.remove("active");

    });


    button.classList.add("active");


    renderEnvelopes();

});




clearSearch.addEventListener("click", () => {

    envelopeSearch.value = "";

    renderEnvelopes();

});




resetFilters.addEventListener("click", () => {

    envelopeSearch.value = "";

    activeFilter = "all";


    document.querySelectorAll(".filter-btn").forEach((btn) => {

        btn.classList.toggle(
            "active",
            btn.dataset.filter === "all"
        );

    });


    renderEnvelopes();

});




const closeLetterModal = () => {
    letterModal.classList.remove("active");
    stopLetterMusic();
};

letterClose.addEventListener("click", closeLetterModal);

if (closeEnvelopeBtn) {
    closeEnvelopeBtn.addEventListener("click", closeLetterModal);
}

// Close letter modal when clicking outside of the content
letterModal.addEventListener("click", (event) => {
    if (event.target === letterModal) {
        closeLetterModal();
    }
});

const letterModalContent = document.querySelector(".letter-modal-content");
if (letterModalContent) {
    letterModalContent.addEventListener("click", (event) => {
        event.stopPropagation();
    });
}

// Close emergency hug modal when clicking outside
hugmodal.addEventListener("click", (event) => {
    if (event.target === hugmodal) {
        hugmodal.classList.remove("active");
    }
});

const hugmodalContent = document.querySelector(".hugmodal-content");
if (hugmodalContent) {
    hugmodalContent.addEventListener("click", (event) => {
        event.stopPropagation();
    });
}

// Close modals when Escape key is pressed
window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        if (letterModal.classList.contains("active")) {
            closeLetterModal();
        }
        if (hugmodal.classList.contains("active")) {
            hugmodal.classList.remove("active");
        }
    }
});




loadEnvelopes();

/* =====================================================
   ANIMATION PRINCIPLES IN WEB
   JavaScript untuk navigasi dan animasi 15 slide
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const slides = Array.from(document.querySelectorAll(".slide"));

    if (slides.length === 0) {
        console.error("Slide tidak ditemukan. Periksa class .slide pada HTML.");
        return;
    }

    let currentSlide = 0;
        // LATAR BELAKANG FULL LAYAR
    slides.forEach(slide => {
        const style = getComputedStyle(slide);
        slide.dataset.bgImage = style.backgroundImage;
        slide.dataset.bgColor = style.backgroundColor;
        slide.style.background = "transparent";
    });

    function applyBackground(slide) {
        document.body.style.backgroundImage = slide.dataset.bgImage;
        document.body.style.backgroundColor = slide.dataset.bgColor;
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundSize = "100% 100%";
    }

    // AKTIFKAN SLIDE PERTAMA
    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === currentSlide);
        slide.setAttribute(
            "aria-hidden",
            index === currentSlide ? "false" : "true"
        );
    });

    // CSS TAMBAHAN
    const extraStyle = document.createElement("style");

    extraStyle.textContent = `
        /* PROGRESS BAR */
        .slide-progress {
            position: fixed;
            z-index: 9998;
            top: 0;
            left: 0;
            height: 4px;
            width: 0;
            background: linear-gradient(90deg, #00bfff, #c9bdff);
            box-shadow: 0 0 12px #00bfff;
            transition: width .35s ease;
        }

        /* TOMBOL PREVIOUS DAN NEXT */
        .presentation-controls {
            position: fixed;
            inset: 0;
            z-index: 9999;
            pointer-events: none;
        }

        .presentation-controls button {
            position: fixed;
            top: 50%;
            transform: translateY(-50%);
            pointer-events: auto;

            border: 1px solid rgba(139,233,255,.45);
            border-radius: 999px;
            padding: 12px 17px;

            color: #fff;
            background: rgba(5, 25, 48, .92);
            box-shadow: 0 0 15px rgba(0,191,255,.2);
            backdrop-filter: blur(10px);

            cursor: pointer;
            font-size: 13px;
            font-weight: 600;
            transition: .2s ease;
        }

        #prev-slide {
            left: 14px;
        }

        #next-slide {
            right: 14px;
        }

        .presentation-controls button:hover:not(:disabled) {
            background: linear-gradient(135deg, #087fa8, #51458c);
            box-shadow: 0 0 18px rgba(0,191,255,.45);
        }

        .presentation-controls button:disabled {
            opacity: .3;
            cursor: not-allowed;
        }

        /* NOMOR SLIDE */
        .slide-counter {
            position: fixed;
            left: 50%;
            bottom: 12px;
            transform: translateX(-50%);
            min-width: 75px;
            padding: 7px 13px;

            text-align: center;
            color: #b9efff;
            background: rgba(5, 15, 32, .88);
            border: 1px solid rgba(139,233,255,.25);
            border-radius: 999px;
            backdrop-filter: blur(10px);

            font: 500 12px Arial, sans-serif;
            letter-spacing: 1px;
            pointer-events: none;
        }

        /* ANIMASI PER POIN */
        .js-reveal {
            animation: jsFadeIn .35s ease-out both;
        }

        @keyframes jsFadeIn {
            from {
                opacity: 0;
                filter: blur(4px);
            }

            to {
                opacity: 1;
                filter: blur(0);
            }
        }

        /* FEEDBACK KUIS */
        .quiz-option.is-correct {
            border-color: #48e0a4 !important;
            background: rgba(30, 150, 100, .28) !important;
            box-shadow: 0 0 16px rgba(72,224,164,.25);
        }

        .quiz-option.is-wrong {
            border-color: #ff7185 !important;
            background: rgba(180, 45, 65, .25) !important;
        }

        #quiz-result {
            margin-top: 14px;
            font-weight: 700;
            text-align: center;
        }

        /* TAMPILAN LAYAR KECIL */
        @media (max-width: 600px) {
            .presentation-controls button {
                padding: 9px 11px;
                font-size: 11px;
            }

            #prev-slide {
                left: 5px;
            }

            #next-slide {
                right: 5px;
            }

            .slide-counter {
                bottom: 7px;
            }
        }
    `;

    document.head.appendChild(extraStyle);

    // PROGRESS BAR
    const progress = document.createElement("div");
    progress.className = "slide-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);

    // NAVIGASI
    const controls = document.createElement("nav");
    controls.className = "presentation-controls";
    controls.setAttribute("aria-label", "Navigasi presentasi");

    controls.innerHTML = `
        <button type="button" id="prev-slide">
            ← Previous
        </button>

        <span class="slide-counter" id="slide-counter">
            01 / ${String(slides.length).padStart(2, "0")}
        </span>

        <button type="button" id="next-slide">
            Next →
        </button>
    `;

    document.body.appendChild(controls);

    const prevButton = document.querySelector("#prev-slide");
    const nextButton = document.querySelector("#next-slide");
    const counter = document.querySelector("#slide-counter");

    // ANIMASI ELEMEN SATU PER SATU
   
function animateSlide(slide) {
    const content = slide.querySelector(".slide-content");
    if (!content) return;

    const isSlide14 = slide.id === "slide-14";

    const elements = content.querySelectorAll(
        isSlide14
            ? ".references h3, .references ol > li"
            : "h1, h2, h3, p, li, .member, .cover-footer, " +
              ".google-gif, .mlbb-video, .duolingo-video, " +
              ".animation-good, .animation-bad, .ux-circle, " +
              ".quiz-question, .references, .closing-text, .closing-image"
    );

    elements.forEach((element, index) => {
        element.classList.remove("js-reveal");
        void element.offsetWidth;

        element.style.animationDelay = `${
            isSlide14 ? index * 35 : index * 100
        }ms`;

        element.classList.add("js-reveal");
    });
}


    // HENTIKAN VIDEO PADA SLIDE LAMA
    function pauseVideos(slide) {
        slide.querySelectorAll("video").forEach(video => {
            video.pause();
        });
    }

    // PERBARUI NAVIGASI
    function updateControls() {
        prevButton.disabled = currentSlide === 0;
        // Di slide terakhir, tombol Next menjadi "Mulai Lagi"
        nextButton.textContent =
        currentSlide === slides.length - 1 ? "↻ Mulai Lagi" : "Next →";

        counter.textContent =
            `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

        progress.style.width =
            `${((currentSlide + 1) / slides.length) * 100}%`;
    }

    // PINDAH SLIDE
    function showSlide(index) {
        if (
            index < 0 ||
            index >= slides.length ||
            index === currentSlide
        ) {
            return;
        }

        const oldSlide = slides[currentSlide];

        pauseVideos(oldSlide);

        oldSlide.classList.remove("active");
        oldSlide.setAttribute("aria-hidden", "true");

        currentSlide = index;

        const newSlide = slides[currentSlide];
                applyBackground(newSlide);

        newSlide.classList.add("active");
        newSlide.setAttribute("aria-hidden", "false");

        animateSlide(newSlide);
        updateControls();
    }

        // FUNGSI NEXT DAN PREVIOUS
    function nextSlide() {
        // Maju. Setelah slide terakhir, kembali ke slide 1
        showSlide((currentSlide + 1) % slides.length);
    }

    function previousSlide() {
        // Mundur satu slide
        showSlide(currentSlide - 1);
    }

    prevButton.addEventListener("click", previousSlide);
    nextButton.addEventListener("click", nextSlide);

    // NAVIGASI KEYBOARD
    document.addEventListener("keydown", event => {
        const target = event.target;

        const isTyping = target.matches(
            "input, textarea, select, [contenteditable='true']"
        );

        const isButton = target.matches("button");

        if (isTyping || isButton) return;

        if (
            event.key === "ArrowRight" ||
            event.key === "PageDown" ||
            event.key === " "
        ) {
            event.preventDefault();
            nextSlide();
        } else if (
            event.key === "ArrowLeft" ||
            event.key === "PageUp"
        ) {
            previousSlide();
                    } else if (event.key === "f" || event.key === "F") {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else {
                document.documentElement.requestFullscreen();
            }
        } else if (event.key === "Home") {
            showSlide(0);
        } else if (event.key === "End") {
            showSlide(slides.length - 1);
        }
    });

    // KUIS SLIDE 12
    const quizOptions = document.querySelectorAll(".quiz-option");
    const quizResult = document.querySelector("#quiz-result");

    quizOptions.forEach(option => {
        option.addEventListener("click", () => {
            if (!quizResult) return;

            // Cegah pilihan berulang.
            if (Array.from(quizOptions).some(item => item.disabled)) {
                return;
            }

            const answer = option.dataset.answer;

            quizOptions.forEach(item => {
                item.disabled = true;

                if (item.dataset.answer === "B") {
                    item.classList.add("is-correct");
                }
            });

            if (answer === "B") {
                quizResult.textContent =
                    "✓ Benar! Animasi tersebut memberikan feedback visual.";

                quizResult.style.color = "#48e0a4";
            } else {
                option.classList.add("is-wrong");

                quizResult.textContent =
                    "Belum tepat. Jawaban yang benar adalah B, memberikan feedback visual.";

                quizResult.style.color = "#ff9aa8";
            }
        });
    });

    // DEMO EASING INTERAKTIF
    const demoBall = document.querySelector("#demo-ball");
    const demoTrack = document.querySelector(".demo-track");
    const demoPlay = document.querySelector("#demo-play");
    const demoDuration = document.querySelector("#demo-duration");
    const demoDurationValue = document.querySelector("#demo-duration-value");
    const demoInfo = document.querySelector("#demo-info");
    const easingButtons = document.querySelectorAll(".demo-btn");

    const easingInfo = {
        "linear": "<strong>Linear</strong>: kecepatan konstan dari awal sampai akhir. Terasa kaku dan mekanis.",
        "ease-in": "<strong>Ease In</strong>: mulai pelan lalu semakin cepat. Cocok untuk elemen yang keluar dari layar.",
        "ease-out": "<strong>Ease Out</strong>: mulai cepat lalu melambat di akhir. Cocok untuk elemen yang muncul.",
        "ease-in-out": "<strong>Ease In-Out</strong>: pelan di awal dan akhir, cepat di tengah. Terasa alami (prinsip Slow In and Slow Out).",
        "cubic-bezier(.34,1.56,.64,1)": "<strong>Bounce</strong>: bergerak melewati tujuan lalu kembali. Terasa hidup dan menyenangkan."
    };

    let selectedEasing = "linear";

    function updateDemoInfo() {
        demoInfo.innerHTML = easingInfo[selectedEasing];
    }

    function playDemo() {
        const seconds = demoDuration.value;
        const distance = demoTrack.clientWidth - demoBall.offsetWidth - 2 *
            parseFloat(getComputedStyle(demoBall).left);

        // Kembalikan bola ke awal tanpa animasi
        demoBall.style.transition = "none";
        demoBall.style.transform = "translateX(0)";
        void demoBall.offsetWidth;

        // Jalankan animasi sesuai pilihan
        demoBall.style.transition =
            `transform ${seconds}s ${selectedEasing}`;
        demoBall.style.transform = `translateX(${distance}px)`;
    }

    easingButtons.forEach(button => {
        button.addEventListener("click", () => {
            easingButtons.forEach(item => item.classList.remove("active"));
            button.classList.add("active");
            selectedEasing = button.dataset.easing;
            updateDemoInfo();
            playDemo();
        });
    });

    demoDuration.addEventListener("input", () => {
        demoDurationValue.textContent =
            Number(demoDuration.value).toFixed(1);
    });

    demoPlay.addEventListener("click", playDemo);
    updateDemoInfo();

    // SKALA OTOMATIS UNTUK HP / TABLET
    function fitStage() {
        const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
        document.documentElement.style.setProperty("--stage-scale", scale);
    }

    fitStage();
    window.addEventListener("resize", fitStage);
    window.addEventListener("orientationchange", fitStage);

    // PETUNJUK PUTAR HP
    const rotateHint = document.createElement("div");
    rotateHint.className = "rotate-hint";
    rotateHint.innerHTML = `
        <span>📱↻</span>
        <p>Putar HP ke mode <strong>landscape</strong><br>
        agar presentasi tampil penuh.</p>
    `;
    document.body.appendChild(rotateHint);

    // GESER LAYAR (SWIPE) UNTUK PINDAH SLIDE
    let touchStartX = 0;
    let touchStartY = 0;
    let touchIgnored = false;

    document.addEventListener("touchstart", event => {
        const target = event.target;
        touchIgnored = !!target.closest("video, input, button, a");
        touchStartX = event.changedTouches[0].clientX;
        touchStartY = event.changedTouches[0].clientY;
    }, { passive: true });

    document.addEventListener("touchend", event => {
        if (touchIgnored) return;

        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;

        // Geser harus cukup jauh dan lebih mendatar daripada menurun
        if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

        if (dx < 0) {
            nextSlide();
        } else {
            previousSlide();
        }
    }, { passive: true });

    // MULAI PRESENTASI
        applyBackground(slides[currentSlide]);
    animateSlide(slides[currentSlide]);
    updateControls();

    console.log(`Presentasi siap: ${slides.length} slide.`);
});
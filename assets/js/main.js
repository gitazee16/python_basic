document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const themeToggle = document.getElementById("themeToggle");
    const quizForm = document.getElementById("quizForm");
    const quizResult = document.getElementById("quizResult");
    const quizScoreBadge = document.getElementById("quizScoreBadge");
    const quizFeedback = document.getElementById("quizFeedback");
    const essayQ4 = document.getElementById("essayQ4");
    const essayQ5 = document.getElementById("essayQ5");
    const quizReset = document.getElementById("quizReset");
    const exerciseShell = document.getElementById("exerciseShell");
    const exerciseForm = document.getElementById("exerciseForm");
    const exercisePrev = document.getElementById("exercisePrev");
    const exerciseNext = document.getElementById("exerciseNext");
    const exerciseFinish = document.getElementById("exerciseFinish");
    const exerciseResult = document.getElementById("exerciseResult");
    const exerciseScoreBadge = document.getElementById("exerciseScoreBadge");
    const exerciseFeedback = document.getElementById("exerciseFeedback");
    const exerciseEssayList = document.getElementById("exerciseEssayList");
    const exerciseStepLabel = document.getElementById("exerciseStepLabel");
    const exerciseTopic = document.getElementById("exerciseTopic");
    const exerciseProgressBar = document.getElementById("exerciseProgressBar");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    if (themeToggle) {
        const savedTheme = localStorage.getItem("theme-mode");
        if (savedTheme === "dark") {
            document.body.classList.add("dark");
            themeToggle.textContent = "Light Mode";
        }

        themeToggle.addEventListener("click", () => {
            const isDark = document.body.classList.toggle("dark");
            localStorage.setItem("theme-mode", isDark ? "dark" : "light");
            themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
        });
    }

    if (quizForm && quizResult && quizScoreBadge && quizFeedback && essayQ4 && essayQ5) {
        quizForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const mcQuestions = ["q1", "q2", "q3"];
            let correct = 0;

            mcQuestions.forEach((name) => {
                const selected = quizForm.querySelector(`input[name="${name}"]:checked`);
                if (selected && selected.hasAttribute("data-correct")) {
                    correct += 1;
                }
            });

            quizScoreBadge.textContent = `${correct} / ${mcQuestions.length}`;

            let message;
            if (correct === mcQuestions.length) {
                message = "Keren! Kamu sudah sangat paham konsep dasarnya.";
            } else if (correct === mcQuestions.length - 1) {
                message = "Hampir sempurna. Cek lagi soal yang salah lalu ulangi latihan.";
            } else {
                message = "Tidak apa-apa kalau belum tinggi. Coba baca lagi materi dan ulangi kuis ini.";
            }
            quizFeedback.textContent = message;

            const q4 = quizForm.elements.namedItem("q4");
            const q5 = quizForm.elements.namedItem("q5");
            const q4Value = q4 && "value" in q4 ? q4.value.trim() : "";
            const q5Value = q5 && "value" in q5 ? q5.value.trim() : "";

            essayQ4.textContent = q4Value || "(Belum ada jawaban)";
            essayQ5.textContent = q5Value || "(Belum ada jawaban)";

            quizResult.hidden = false;
            quizResult.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        if (quizReset) {
            quizReset.addEventListener("click", () => {
                quizResult.hidden = true;
                essayQ4.textContent = "";
                essayQ5.textContent = "";
            });
        }
    }

    if (
        exerciseShell &&
        exerciseForm &&
        exercisePrev &&
        exerciseNext &&
        exerciseFinish &&
        exerciseResult &&
        exerciseScoreBadge &&
        exerciseFeedback &&
        exerciseEssayList &&
        exerciseStepLabel &&
        exerciseTopic &&
        exerciseProgressBar
    ) {
        const total = Number(exerciseShell.getAttribute("data-total") || "0");
        const cards = Array.from(exerciseForm.querySelectorAll(".exercise-card"));
        let currentStep = 1;

        const showStep = (step) => {
            currentStep = Math.max(1, Math.min(total, step));
            cards.forEach((card) => {
                const cardStep = Number(card.getAttribute("data-step") || "0");
                card.hidden = cardStep !== currentStep;
            });

            const active = cards.find((c) => Number(c.getAttribute("data-step") || "0") === currentStep);
            const topic = active ? active.getAttribute("data-topic") || "" : "";

            exerciseStepLabel.textContent = `Langkah ${currentStep} / ${total}`;
            exerciseTopic.textContent = topic ? `Topik: ${topic}` : "";

            const pct = total > 0 ? Math.round((currentStep / total) * 100) : 0;
            exerciseProgressBar.style.width = `${pct}%`;

            exercisePrev.disabled = currentStep === 1;
            const isLast = currentStep === total;
            exerciseNext.hidden = isLast;
            exerciseFinish.hidden = !isLast;
        };

        const getMcStats = () => {
            const mcCards = cards.filter((c) => c.getAttribute("data-type") === "mc");
            let correct = 0;
            mcCards.forEach((card) => {
                const step = card.getAttribute("data-step");
                const input = step ? exerciseForm.querySelector(`input[name="ex${step}"]:checked`) : null;
                if (input && input.hasAttribute("data-correct")) {
                    correct += 1;
                }
            });
            return { correct, total: mcCards.length };
        };

        const buildEssaySummary = () => {
            const essayCards = cards.filter((c) => c.getAttribute("data-type") === "essay");
            exerciseEssayList.innerHTML = "";

            essayCards.forEach((card) => {
                const step = Number(card.getAttribute("data-step") || "0");
                const title = card.querySelector(".exercise-title")?.textContent || `Soal ${step}`;
                const textarea = exerciseForm.elements.namedItem(`ex${step}`);
                const value = textarea && "value" in textarea ? String(textarea.value).trim() : "";

                const item = document.createElement("div");
                item.className = "exercise-essay-item";

                const h4 = document.createElement("h4");
                h4.textContent = title;
                item.appendChild(h4);

                const pre = document.createElement("pre");
                pre.textContent = value || "(Belum ada jawaban)";
                item.appendChild(pre);

                exerciseEssayList.appendChild(item);
            });
        };

        exercisePrev.addEventListener("click", () => showStep(currentStep - 1));
        exerciseNext.addEventListener("click", () => showStep(currentStep + 1));

        exerciseForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const stats = getMcStats();
            exerciseScoreBadge.textContent = `${stats.correct} / ${stats.total}`;

            let msg;
            if (stats.total === 0) {
                msg = "Latihan selesai. Jawaban esai siap direview manual.";
            } else if (stats.correct === stats.total) {
                msg = "Mantap! Skor pilihan ganda kamu sempurna.";
            } else if (stats.correct >= Math.ceil(stats.total * 0.7)) {
                msg = "Bagus! Tinggal perkuat beberapa konsep lewat materi dan latihan ulang.";
            } else {
                msg = "Ayo semangat. Coba ulang materi, lalu kerjakan latihan lagi pelan-pelan.";
            }
            exerciseFeedback.textContent = msg;

            buildEssaySummary();
            exerciseResult.hidden = false;
            exerciseResult.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        showStep(1);
    }
});

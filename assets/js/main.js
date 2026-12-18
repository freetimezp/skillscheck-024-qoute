/* =========================================
   SKILLS CHECK 024
   SIMPLE QUOTE BLOCK
   QUIZ ENGINE
========================================= */

const QuoteBlockQuiz = (() => {
    "use strict";

    /* =====================================
       01. CONFIGURATION
    ===================================== */

    const CONFIG = {
        testId: "024",
        title: "Simple Quote Block",
        totalQuestions: 20,

        storageKey: "freetimezp:roadmap:skill-check-results:v1",
        historyLimit: 20,

        passingScore: 70,
    };

    /* =====================================
       02. DOM ELEMENTS
    ===================================== */

    const elements = {};

    function cacheElements() {
        const ids = [
            "startChallenge",
            "beginChallenge",
            "challengeIntro",
            "quizWorkspace",

            "currentQuestionNumber",
            "totalQuestions",
            "questionCategory",
            "questionProgressFill",
            "questionLabel",
            "questionTitle",
            "questionDescription",

            "questionCode",
            "questionCodeLanguage",
            "questionCodeContent",

            "answerOptions",
            "answerFeedback",
            "feedbackTitle",
            "feedbackText",

            "skipQuestion",
            "nextQuestion",

            "questionMap",
            "mapAnsweredCount",

            "scoreRing",
            "liveScore",
            "scoreMessage",

            "answeredCount",
            "correctCount",
            "incorrectCount",

            "sidebarProgress",
            "sidebarProgressFill",

            "resultsContent",
            "resultsEmpty",

            "resultRing",
            "resultPercentage",
            "resultTitle",
            "resultMessage",
            "resultStatus",

            "resultTotal",
            "resultCorrect",
            "resultIncorrect",
            "resultPoints",

            "reviewCount",
            "reviewList",
            "reviewAnswers",
            "restartQuiz",

            "menuToggle",
            "sidebar",
            "sidebarOverlay",
        ];

        ids.forEach((id) => {
            elements[id] = document.getElementById(id);
        });
    }

    /* =====================================
       03. QUESTION DATABASE
    ===================================== */

    const QUESTIONS = [
        {
            category: "SEMANTIC HTML",
            title: "Which HTML element represents a quotation taken from another source?",
            description:
                "Choose the semantic element intended for a quotation that forms its own block.",
            code: null,
            options: [
                "The <blockquote> element",
                "The <q> element",
                "The <cite> element",
                "The <quote> element",
            ],
            answer: 0,
            explanation:
                "The <blockquote> element represents a section quoted from another source. It is appropriate for longer, standalone quotations.",
        },
        {
            category: "SEMANTIC HTML",
            title: "Which element is intended for a short quotation inside a sentence?",
            description:
                "Think about a quotation that appears naturally within a paragraph.",
            code: null,
            options: ["<blockquote>", "<q>", "<cite>", "<footer>"],
            answer: 1,
            explanation:
                "The <q> element represents a short inline quotation. Browsers commonly add quotation marks automatically.",
        },
        {
            category: "HTML STRUCTURE",
            title: "What is the purpose of the cite attribute on a blockquote?",
            description:
                "The attribute can provide information about the source of the quotation.",
            code: `<blockquote cite="https://example.com/source">
    A meaningful quotation.
</blockquote>`,
            options: [
                "To display the author's name",
                "To change the quotation's font",
                "To provide the URL of the source",
                "To automatically add a citation footer",
            ],
            answer: 2,
            explanation:
                "The cite attribute can contain the URL of the source document. It does not automatically display a citation or author.",
        },
        {
            category: "SEMANTIC HTML",
            title: "Which statement about the <cite> element is correct?",
            description:
                "Consider how you should identify the source of a quotation.",
            code: null,
            options: [
                "It is intended for every author's name",
                "It represents the title of a creative work",
                "It automatically creates a blockquote",
                "It adds decorative quotation marks",
            ],
            answer: 1,
            explanation:
                "The <cite> element identifies the title of a creative work, such as a book, film, article, or painting. A person's name alone is not normally the correct use.",
        },
        {
            category: "HTML STRUCTURE",
            title: "Which element is suitable for attribution information placed after a quotation?",
            description:
                "You want to group the source or attribution information at the end of a quote.",
            code: `<blockquote>
    <p>Design is intelligence made visible.</p>

    <footer>
        Attribution goes here.
    </footer>
</blockquote>`,
            options: ["<footer>", "<header>", "<main>", "<aside>"],
            answer: 0,
            explanation:
                "A footer inside a blockquote can contain attribution or related information about the quotation.",
        },
        {
            category: "CSS DECORATION",
            title: "Which CSS pseudo-element can add a decorative quotation mark before the text?",
            description:
                "You want the quotation mark to be generated by CSS rather than written into the HTML.",
            code: `.quote::before {
    content: "“";
}`,
            options: ["::after", "::before", ":hover", "::placeholder"],
            answer: 1,
            explanation:
                "The ::before pseudo-element creates generated content before an element's actual content. It is commonly used for decorative quotation marks.",
        },
        {
            category: "CSS DECORATION",
            title: "Which CSS property controls the spacing between lines of text?",
            description:
                "A quote looks cramped vertically. You want to increase the distance between text lines.",
            code: `.quote {
    /* Which property? */
}`,
            options: [
                "letter-spacing",
                "word-spacing",
                "line-height",
                "text-indent",
            ],
            answer: 2,
            explanation:
                "line-height controls the height of a line box and therefore the vertical spacing between lines of text.",
        },
        {
            category: "CSS LAYOUT",
            title: "Which property creates space between the text and the border of a quote card?",
            description:
                "The quotation touches the card's border. You want space inside the card.",
            code: `.quote-card {
    border: 1px solid #ddd;
}`,
            options: ["margin", "padding", "outline", "gap"],
            answer: 1,
            explanation:
                "Padding creates internal space between an element's content and its border. Margin creates space outside the element.",
        },
        {
            category: "CSS DECORATION",
            title: "Which property creates a colored vertical accent on the left side of a quote?",
            description: "You want a simple editorial blockquote design.",
            code: `.quote {
    /* Add a 4px solid coral left border */
}`,
            options: [
                "border-left",
                "outline-left",
                "left-border",
                "border-inline",
            ],
            answer: 0,
            explanation:
                "border-left sets the width, style, and color of the left border. For example: border-left: 4px solid coral.",
        },
        {
            category: "CSS TYPOGRAPHY",
            title: "Which CSS property changes the thickness of a font?",
            description:
                "You want the quote to appear lighter or bolder without changing its font family.",
            code: `.quote {
    /* Change font thickness */
}`,
            options: [
                "font-style",
                "font-family",
                "font-weight",
                "text-transform",
            ],
            answer: 2,
            explanation:
                "font-weight controls the thickness of text. Common values include 400, 500, 600, and 700.",
        },
        {
            category: "CSS TYPOGRAPHY",
            title: "Which property selects the typeface used for a quotation?",
            description:
                "You want to use an elegant serif font for the main quote.",
            code: `.quote {
    font-family: "Playfair Display", serif;
}`,
            options: [
                "font-size",
                "font-family",
                "font-variant",
                "font-weight",
            ],
            answer: 1,
            explanation:
                "font-family defines the typeface. You can provide fallback fonts in case the preferred font is unavailable.",
        },
        {
            category: "CSS DECORATION",
            title: "What does the content property do in this example?",
            description: "Look at the generated content of the pseudo-element.",
            code: `.quote::before {
    content: "“";
    color: coral;
}`,
            options: [
                "Changes the HTML element",
                "Adds generated content",
                "Changes the font size",
                "Creates a new paragraph",
            ],
            answer: 1,
            explanation:
                "The content property specifies generated content for a pseudo-element. It does not insert a real HTML node into the document.",
        },
        {
            category: "CSS LAYOUT",
            title: "Which declaration helps prevent a quote card from becoming too wide?",
            description:
                "You want the text to remain comfortable to read on a large screen.",
            code: `.quote-card {
    /* Set a maximum width of 700px */
}`,
            options: [
                "width: 700px",
                "min-width: 700px",
                "max-width: 700px",
                "height: 700px",
            ],
            answer: 2,
            explanation:
                "max-width limits how wide an element can grow while still allowing it to shrink on smaller screens.",
        },
        {
            category: "RESPONSIVE CSS",
            title: "Which CSS approach is suitable for adapting quote typography on mobile?",
            description:
                "You want the font size to adjust smoothly between different viewport widths.",
            code: `.quote {
    font-size: clamp(1.4rem, 3vw, 2.5rem);
}`,
            options: [
                "Using only a fixed 100px font size",
                "Using clamp() with minimum, preferred, and maximum values",
                "Using display: none",
                "Using position: fixed",
            ],
            answer: 1,
            explanation:
                "clamp() defines a minimum, preferred, and maximum value. It is useful for fluid responsive typography.",
        },
        {
            category: "SEMANTIC HTML",
            title: "Should a decorative quotation mark replace the semantic blockquote element?",
            description:
                "You are building a quote component with a large visual quotation mark.",
            options: [
                "Yes, a quotation mark is enough",
                "Yes, if it uses a serif font",
                "No, visual decoration does not replace semantic HTML",
                "No, because CSS cannot style blockquotes",
            ],
            answer: 2,
            explanation:
                "Decorative styling communicates visual appearance. The blockquote element communicates the meaning and structure of the quoted content.",
        },
        {
            category: "CSS ACCESSIBILITY",
            title: "What should you consider when adding quotation marks with CSS?",
            description:
                "A screen reader should not announce decorative characters unnecessarily.",
            options: [
                "Use decorative marks as the only source of quotation content",
                "Hide purely decorative generated content from assistive technology where appropriate",
                "Remove the actual quotation text",
                "Use a background image instead of text",
            ],
            answer: 1,
            explanation:
                "Decorative content should not create confusing or repeated announcements. Keep the actual quotation in semantic HTML and consider aria-hidden on separate decorative elements when needed.",
        },
        {
            category: "CSS TYPOGRAPHY",
            title: "Which declaration makes text italic?",
            description:
                "You want to give a phrase inside the quote a different typographic style.",
            code: `.quote em {
    /* Apply italic styling */
}`,
            options: [
                "font-style: italic",
                "font-weight: italic",
                "text-decoration: italic",
                "font-family: italic",
            ],
            answer: 0,
            explanation:
                "font-style: italic applies italic styling. The semantic <em> element can also indicate emphasis in the HTML.",
        },
        {
            category: "CSS LAYOUT",
            title: "Which CSS property controls the space outside a quote card?",
            description:
                "You want to separate the quote card from the next section.",
            options: ["padding", "margin", "line-height", "border-spacing"],
            answer: 1,
            explanation:
                "Margin creates space outside an element's border and can separate the quote card from neighboring elements.",
        },
        {
            category: "CSS DECORATION",
            title: "Which property rounds the corners of a quote card?",
            description: "You want a soft, rounded card design.",
            code: `.quote-card {
    /* Round the corners */
}`,
            options: [
                "border-radius",
                "border-style",
                "corner-shape",
                "outline-radius",
            ],
            answer: 0,
            explanation:
                "border-radius rounds the corners of an element's border box.",
        },
        {
            category: "HTML & CSS",
            title: "Which approach creates the most maintainable quote component?",
            description:
                "Choose the best overall approach for a reusable quote block.",
            options: [
                "Use a single image containing the entire quotation",
                "Use semantic HTML for content and CSS for visual styling",
                "Use only decorative pseudo-elements",
                "Place all text inside a CSS background image",
            ],
            answer: 1,
            explanation:
                "Semantic HTML provides meaningful structure, while CSS controls presentation. This approach is accessible, responsive, and easier to maintain.",
        },
    ];

    /* =====================================
       04. STATE
    ===================================== */

    let questions = [];
    let currentIndex = 0;

    let selectedAnswer = null;
    let answerChecked = false;

    let startedAt = null;
    let finishedAt = null;

    let quizStarted = false;
    let quizFinished = false;

    let questionResults = [];

    let observer = null;

    /* =====================================
       05. HELPERS
    ===================================== */

    function shuffleArray(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    function formatNumber(number) {
        return String(number).padStart(2, "0");
    }

    function percentage(value, total) {
        if (!total) return 0;

        return Math.round((value / total) * 100);
    }

    function getDuration() {
        if (!startedAt) return 0;

        const end = finishedAt || Date.now();

        return Math.max(0, Math.round((end - startedAt) / 1000));
    }

    function formatDuration(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${minutes}m ${remainingSeconds}s`;
    }

    function shuffleQuestions() {
        return shuffleArray(
            QUESTIONS.map((question) => {
                const optionObjects = question.options.map((option, index) => ({
                    text: option,
                    isCorrect: index === question.answer,
                }));

                const shuffledOptions = shuffleArray(optionObjects);

                return {
                    ...question,

                    options: shuffledOptions.map((option) => option.text),

                    answer: shuffledOptions.findIndex(
                        (option) => option.isCorrect,
                    ),
                };
            }),
        );
    }

    function createQuestionResults() {
        return questions.map(() => ({
            selectedAnswer: null,
            status: "unanswered",
        }));
    }

    function getCounts() {
        const correct = questionResults.filter(
            (result) => result.status === "correct",
        ).length;

        const incorrect = questionResults.filter(
            (result) => result.status === "incorrect",
        ).length;

        const skipped = questionResults.filter(
            (result) => result.status === "skipped",
        ).length;

        const completed = correct + incorrect + skipped;

        return {
            correct,
            incorrect,
            skipped,
            completed,
            unanswered: CONFIG.totalQuestions - completed,
        };
    }

    /* =====================================
       06. LOCAL STORAGE
    ===================================== */

    function readStorage() {
        try {
            const raw = localStorage.getItem(CONFIG.storageKey);

            if (!raw) {
                return {
                    schemaVersion: 1,
                    updatedAt: null,
                    tests: {},
                };
            }

            const parsed = JSON.parse(raw);

            if (
                !parsed ||
                typeof parsed !== "object" ||
                Array.isArray(parsed)
            ) {
                throw new Error("Invalid storage format");
            }

            if (
                !parsed.tests ||
                typeof parsed.tests !== "object" ||
                Array.isArray(parsed.tests)
            ) {
                parsed.tests = {};
            }

            parsed.schemaVersion = parsed.schemaVersion || 1;

            return parsed;
        } catch (error) {
            console.warn(
                "[Skills Check 024] Could not read saved results:",
                error,
            );

            return {
                schemaVersion: 1,
                updatedAt: null,
                tests: {},
            };
        }
    }

    function saveResult(result) {
        try {
            const storage = readStorage();

            const previous = storage.tests[CONFIG.testId] || {};

            const previousHistory = Array.isArray(previous.history)
                ? previous.history
                : [];

            const attempts = (Number(previous.attempts) || 0) + 1;

            const history = [result, ...previousHistory].slice(
                0,
                CONFIG.historyLimit,
            );

            const previousBest = previous.best || null;

            let best = result;

            if (previousBest) {
                const previousPercentage = Number(previousBest.percentage) || 0;

                const previousScore = Number(previousBest.score) || 0;

                const isBetter =
                    result.percentage > previousPercentage ||
                    (result.percentage === previousPercentage &&
                        result.score > previousScore);

                if (!isBetter) {
                    best = previousBest;
                }
            }

            storage.tests[CONFIG.testId] = {
                testId: CONFIG.testId,
                title: CONFIG.title,

                attempts,

                latest: result,
                best,

                history,
            };

            storage.schemaVersion = 1;
            storage.updatedAt = new Date().toISOString();

            localStorage.setItem(CONFIG.storageKey, JSON.stringify(storage));

            return true;
        } catch (error) {
            console.warn("[Skills Check 024] Could not save results:", error);

            return false;
        }
    }

    /* =====================================
       07. START / RESTART
    ===================================== */

    function startQuiz() {
        questions = shuffleQuestions();

        currentIndex = 0;

        selectedAnswer = null;
        answerChecked = false;

        startedAt = Date.now();
        finishedAt = null;

        quizStarted = true;
        quizFinished = false;

        questionResults = createQuestionResults();

        elements.challengeIntro.hidden = true;
        elements.quizWorkspace.hidden = false;

        elements.resultsContent.hidden = true;
        elements.resultsEmpty.hidden = false;

        renderQuestionMap();
        renderQuestion();
        updateDashboard();

        scrollToChallenge();
    }

    function scrollToChallenge() {
        const challenge = document.getElementById("challenge");

        if (!challenge) return;

        challenge.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }

    /* =====================================
       08. QUESTION RENDERING
    ===================================== */

    function renderQuestion() {
        if (!questions.length || quizFinished) return;

        const question = questions[currentIndex];
        const result = questionResults[currentIndex];

        selectedAnswer = result.selectedAnswer;
        answerChecked =
            result.status === "correct" || result.status === "incorrect";

        elements.currentQuestionNumber.textContent = formatNumber(
            currentIndex + 1,
        );

        elements.totalQuestions.textContent = CONFIG.totalQuestions;

        elements.questionLabel.textContent = `QUESTION ${formatNumber(currentIndex + 1)}`;

        elements.questionCategory.textContent = question.category;

        elements.questionTitle.textContent = question.title;

        elements.questionDescription.textContent = question.description || "";

        /* Code example */

        if (question.code) {
            elements.questionCode.hidden = false;

            elements.questionCodeLanguage.textContent = "HTML / CSS";

            elements.questionCodeContent.textContent = question.code;
        } else {
            elements.questionCode.hidden = true;
            elements.questionCodeContent.textContent = "";
        }

        /* Answers */

        renderAnswers(question, result);

        /* Feedback */

        if (answerChecked) {
            showFeedback(question, result);
        } else {
            hideFeedback();
        }

        /* Actions */

        elements.skipQuestion.hidden = result.status !== "unanswered";

        elements.nextQuestion.disabled =
            selectedAnswer === null && !answerChecked;

        if (answerChecked) {
            elements.nextQuestion.disabled = false;
            elements.nextQuestion.querySelector("span").textContent =
                "Next question";
        } else {
            elements.nextQuestion.querySelector("span").textContent =
                "Check answer";
        }

        /* Progress */

        const progress = percentage(currentIndex + 1, CONFIG.totalQuestions);

        elements.questionProgressFill.style.width = `${progress}%`;

        updateQuestionMap();
        updateDashboard();
    }

    /* =====================================
       09. ANSWER OPTIONS
    ===================================== */

    function renderAnswers(question, result) {
        elements.answerOptions.replaceChildren();

        const letters = ["A", "B", "C", "D"];

        question.options.forEach((option, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "answer-option";

            button.setAttribute(
                "aria-pressed",
                String(selectedAnswer === index),
            );

            const letter = document.createElement("span");
            letter.className = "option-letter";
            letter.textContent = letters[index];

            const text = document.createElement("span");
            text.className = "option-text";
            text.textContent = option;

            button.append(letter, text);

            if (selectedAnswer === index) {
                button.classList.add("selected");
            }

            if (answerChecked) {
                button.disabled = true;

                if (index === question.answer) {
                    button.classList.add("correct");
                } else if (index === selectedAnswer) {
                    button.classList.add("incorrect");
                } else {
                    button.classList.add("dimmed");
                }
            }

            button.addEventListener("click", () => {
                selectAnswer(index);
            });

            elements.answerOptions.appendChild(button);
        });
    }

    function selectAnswer(index) {
        if (quizFinished || answerChecked) return;

        const result = questionResults[currentIndex];

        if (result.status !== "unanswered") return;

        selectedAnswer = index;

        result.selectedAnswer = index;

        renderAnswers(questions[currentIndex], result);

        elements.nextQuestion.disabled = false;

        elements.nextQuestion.querySelector("span").textContent =
            "Check answer";
    }

    /* =====================================
       10. CHECK ANSWER
    ===================================== */

    function checkAnswer() {
        if (quizFinished) return;

        if (answerChecked) {
            moveToNextQuestion();
            return;
        }

        if (selectedAnswer === null) return;

        const question = questions[currentIndex];
        const result = questionResults[currentIndex];

        const isCorrect = selectedAnswer === question.answer;

        result.selectedAnswer = selectedAnswer;
        result.status = isCorrect ? "correct" : "incorrect";

        answerChecked = true;

        renderAnswers(question, result);
        showFeedback(question, result);

        elements.skipQuestion.hidden = true;

        elements.nextQuestion.disabled = false;
        elements.nextQuestion.querySelector("span").textContent =
            getCounts().unanswered === 0 ? "View results" : "Next question";

        updateQuestionMap();
        updateDashboard();
    }

    /* =====================================
       11. FEEDBACK
    ===================================== */

    function showFeedback(question, result) {
        const isCorrect = result.status === "correct";

        elements.answerFeedback.hidden = false;

        elements.answerFeedback.classList.toggle("is-incorrect", !isCorrect);

        elements.feedbackTitle.textContent = isCorrect
            ? "Correct answer!"
            : "Not quite — keep learning.";

        elements.feedbackText.textContent = question.explanation;

        const icon = elements.answerFeedback.querySelector(".feedback-icon i");

        icon.className = isCorrect ? "fa-solid fa-check" : "fa-solid fa-xmark";
    }

    function hideFeedback() {
        elements.answerFeedback.hidden = true;

        elements.answerFeedback.classList.remove("is-incorrect");

        elements.feedbackTitle.textContent = "";
        elements.feedbackText.textContent = "";
    }

    /* =====================================
       12. SKIP QUESTION
    ===================================== */

    function skipQuestion() {
        if (quizFinished || answerChecked) return;

        const result = questionResults[currentIndex];

        if (result.status !== "unanswered") return;

        result.status = "skipped";
        result.selectedAnswer = null;

        selectedAnswer = null;

        updateQuestionMap();
        updateDashboard();

        moveToNextQuestion();
    }

    /* =====================================
       13. QUESTION NAVIGATION
    ===================================== */

    function moveToNextQuestion() {
        if (quizFinished) return;

        const nextIndex = findNextUnanswered();

        if (nextIndex !== -1) {
            currentIndex = nextIndex;
            renderQuestion();
            return;
        }

        if (getCounts().unanswered === 0) {
            finishQuiz();
        }
    }

    function findNextUnanswered() {
        const total = questions.length;

        for (let offset = 1; offset <= total; offset++) {
            const index = (currentIndex + offset) % total;

            if (questionResults[index].status === "unanswered") {
                return index;
            }
        }

        return -1;
    }

    function goToQuestion(index) {
        if (quizFinished || index < 0 || index >= questions.length) {
            return;
        }

        currentIndex = index;
        renderQuestion();

        const questionCard = document.querySelector(".question-card");

        if (questionCard) {
            questionCard.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
            });
        }
    }

    /* =====================================
       14. QUESTION MAP
    ===================================== */

    function renderQuestionMap() {
        elements.questionMap.replaceChildren();

        questions.forEach((question, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "map-question";

            button.textContent = formatNumber(index + 1);

            button.setAttribute("aria-label", `Go to question ${index + 1}`);

            button.addEventListener("click", () => {
                goToQuestion(index);
            });

            elements.questionMap.appendChild(button);
        });

        updateQuestionMap();
    }

    function updateQuestionMap() {
        const buttons = elements.questionMap.querySelectorAll(".map-question");

        buttons.forEach((button, index) => {
            const result = questionResults[index];

            button.classList.remove(
                "current",
                "correct",
                "incorrect",
                "skipped",
            );

            if (index === currentIndex) {
                button.classList.add("current");
            }

            if (
                result.status === "correct" ||
                result.status === "incorrect" ||
                result.status === "skipped"
            ) {
                button.classList.remove("current");
                button.classList.add(result.status);
            }

            if (index === currentIndex) {
                button.setAttribute("aria-current", "step");
            } else {
                button.removeAttribute("aria-current");
            }
        });

        const counts = getCounts();

        elements.mapAnsweredCount.textContent = `${counts.completed} / ${CONFIG.totalQuestions} ANSWERED`;
    }

    /* =====================================
       15. LIVE DASHBOARD
    ===================================== */

    function updateDashboard() {
        const counts = getCounts();

        const score = percentage(counts.correct, CONFIG.totalQuestions);

        elements.liveScore.textContent = `${score}%`;

        elements.scoreRing.style.setProperty("--score", score);

        elements.answeredCount.textContent = counts.completed;

        elements.correctCount.textContent = counts.correct;

        elements.incorrectCount.textContent = counts.incorrect;

        const progress = percentage(counts.completed, CONFIG.totalQuestions);

        elements.sidebarProgress.textContent = `${progress}%`;

        elements.sidebarProgressFill.style.width = `${progress}%`;

        if (counts.completed === 0) {
            elements.scoreMessage.textContent = "Your journey starts here.";
        } else if (score >= 90) {
            elements.scoreMessage.textContent = "Excellent work. Keep it up!";
        } else if (score >= CONFIG.passingScore) {
            elements.scoreMessage.textContent =
                "Good progress. You're getting there.";
        } else {
            elements.scoreMessage.textContent = "Keep practicing and learning.";
        }
    }

    /* =====================================
       16. FINISH QUIZ
    ===================================== */

    function finishQuiz() {
        if (quizFinished) return;

        const counts = getCounts();

        if (counts.unanswered > 0) return;

        quizFinished = true;
        finishedAt = Date.now();

        const score = counts.correct;

        const finalPercentage = percentage(score, CONFIG.totalQuestions);

        const duration = getDuration();

        const completedAt = new Date().toISOString();

        const result = {
            score,
            total: CONFIG.totalQuestions,
            percentage: finalPercentage,

            correct: counts.correct,
            incorrect: counts.incorrect,
            skipped: counts.skipped,

            duration,
            completedAt,
        };

        saveResult(result);

        renderResults(result);

        elements.quizWorkspace.hidden = true;

        elements.resultsContent.hidden = false;
        elements.resultsEmpty.hidden = true;

        elements.sidebarProgress.textContent = "100%";
        elements.sidebarProgressFill.style.width = "100%";

        elements.resultsContent.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

        updateNavigationActiveState("results");
    }

    /* =====================================
       17. RESULTS
    ===================================== */

    function renderResults(result) {
        const passed = result.percentage >= CONFIG.passingScore;

        elements.resultPercentage.textContent = `${result.percentage}%`;

        elements.resultRing.style.setProperty("--score", result.percentage);

        elements.resultTotal.textContent = result.total;

        elements.resultCorrect.textContent = result.correct;

        elements.resultIncorrect.textContent = result.incorrect;

        elements.resultPoints.textContent = `${result.score}/${result.total}`;

        elements.resultTitle.textContent = getResultTitle(result.percentage);

        elements.resultMessage.textContent = getResultMessage(result);

        elements.resultStatus.innerHTML = passed
            ? `<i class="fa-solid fa-award"></i><span>PASSING SCORE</span>`
            : `<i class="fa-solid fa-book-open"></i><span>KEEP PRACTICING</span>`;

        renderReview();
    }

    function getResultTitle(score) {
        if (score === 100) return "Perfectly expressed.";
        if (score >= 90) return "Outstanding work.";
        if (score >= 80) return "Beautiful progress.";
        if (score >= 70) return "Well done.";
        if (score >= 50) return "You're getting closer.";

        return "A good place to start.";
    }

    function getResultMessage(result) {
        const duration = formatDuration(result.duration);

        if (result.percentage >= 90) {
            return `You understand the essentials of semantic quote blocks and decorative styling. You scored ${result.score} out of ${result.total} in ${duration}.`;
        }

        if (result.percentage >= CONFIG.passingScore) {
            return `You have a solid understanding of the topic. Review the explanations below to strengthen your knowledge. Time: ${duration}.`;
        }

        return `There is more to explore. Review each explanation, practice the concepts, and try the challenge again. Time: ${duration}.`;
    }

    /* =====================================
       18. ANSWER REVIEW
    ===================================== */

    function renderReview() {
        elements.reviewList.replaceChildren();

        elements.reviewCount.textContent = `${CONFIG.totalQuestions} QUESTIONS`;

        questions.forEach((question, index) => {
            const result = questionResults[index];

            const item = document.createElement("article");

            item.className = `review-item ${result.status}`;

            /* Header */

            const header = document.createElement("div");
            header.className = "review-item-header";

            const number = document.createElement("span");
            number.className = "review-question-number";
            number.textContent = `QUESTION ${formatNumber(index + 1)}`;

            const status = document.createElement("span");
            status.className = "review-result-label";

            if (result.status === "correct") {
                status.innerHTML = '<i class="fa-solid fa-check"></i> CORRECT';
            } else if (result.status === "incorrect") {
                status.innerHTML =
                    '<i class="fa-solid fa-xmark"></i> INCORRECT';
            } else {
                status.innerHTML = '<i class="fa-solid fa-minus"></i> SKIPPED';
            }

            header.append(number, status);

            /* Question */

            const title = document.createElement("h4");
            title.textContent = question.title;

            /* Answers */

            const answer = document.createElement("p");
            answer.className = "review-answer";

            const selectedText =
                result.selectedAnswer !== null
                    ? question.options[result.selectedAnswer]
                    : "No answer selected";

            const correctText = question.options[question.answer];

            const selectedLabel = document.createElement("strong");
            selectedLabel.textContent = "Your answer: ";

            answer.append(selectedLabel, document.createTextNode(selectedText));

            const correctAnswer = document.createElement("p");
            correctAnswer.className = "review-answer";

            const correctLabel = document.createElement("strong");
            correctLabel.textContent = "Correct answer: ";

            correctAnswer.append(
                correctLabel,
                document.createTextNode(correctText),
            );

            /* Explanation */

            const explanation = document.createElement("p");
            explanation.className = "review-explanation";
            explanation.textContent = question.explanation;

            item.append(header, title, answer, correctAnswer, explanation);

            elements.reviewList.appendChild(item);
        });
    }

    /* =====================================
       19. REVIEW BUTTON
    ===================================== */

    function scrollToReview() {
        const review = document.getElementById("reviewSection");

        if (!review) return;

        review.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }

    /* =====================================
       20. NAVIGATION
    ===================================== */

    function updateNavigationActiveState(sectionId) {
        document.querySelectorAll(".nav-link").forEach((link) => {
            const isActive = link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active", isActive);
        });
    }

    function initSectionObserver() {
        if (!("IntersectionObserver" in window)) return;

        const sections = document.querySelectorAll(".main-content > .section");

        observer = new IntersectionObserver(
            (entries) => {
                const visibleEntries = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (!visibleEntries.length) return;

                updateNavigationActiveState(visibleEntries[0].target.id);
            },
            {
                rootMargin: "-20% 0px -60% 0px",
                threshold: [0, 0.1, 0.25, 0.5],
            },
        );

        sections.forEach((section) => observer.observe(section));
    }

    /* =====================================
       21. MOBILE NAVIGATION
    ===================================== */

    function openMobileMenu() {
        elements.sidebar.classList.add("is-open");
        elements.sidebarOverlay.classList.add("is-visible");

        elements.menuToggle.setAttribute("aria-expanded", "true");
        elements.menuToggle.setAttribute("aria-label", "Close navigation");

        elements.menuToggle.innerHTML =
            '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';

        document.body.classList.add("menu-open");
    }

    function closeMobileMenu() {
        elements.sidebar.classList.remove("is-open");
        elements.sidebarOverlay.classList.remove("is-visible");

        elements.menuToggle.setAttribute("aria-expanded", "false");
        elements.menuToggle.setAttribute("aria-label", "Open navigation");

        elements.menuToggle.innerHTML =
            '<i class="fa-solid fa-bars" aria-hidden="true"></i>';

        document.body.classList.remove("menu-open");
    }

    function toggleMobileMenu() {
        const isOpen = elements.sidebar.classList.contains("is-open");

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    function initMobileNavigation() {
        elements.menuToggle.addEventListener("click", toggleMobileMenu);

        elements.sidebarOverlay.addEventListener("click", closeMobileMenu);

        document.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 950) {
                closeMobileMenu();
            }
        });
    }

    /* =====================================
       22. EVENT LISTENERS
    ===================================== */

    function bindEvents() {
        elements.startChallenge.addEventListener("click", startQuiz);

        elements.beginChallenge.addEventListener("click", startQuiz);

        elements.nextQuestion.addEventListener("click", checkAnswer);

        elements.skipQuestion.addEventListener("click", skipQuestion);

        elements.restartQuiz.addEventListener("click", startQuiz);

        elements.reviewAnswers.addEventListener("click", scrollToReview);
    }

    /* =====================================
       23. INITIALIZATION
    ===================================== */

    function init() {
        cacheElements();

        bindEvents();

        initMobileNavigation();
        initSectionObserver();

        elements.totalQuestions.textContent = CONFIG.totalQuestions;

        elements.challengeIntro.hidden = false;
        elements.quizWorkspace.hidden = true;

        elements.resultsContent.hidden = true;
        elements.resultsEmpty.hidden = false;

        updateNavigationActiveState("overview");

        console.info(
            `[Skills Check ${CONFIG.testId}] Initialized successfully.`,
        );
    }

    return {
        init,
        startQuiz,
    };
})();

/* =========================================
   24. START APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    QuoteBlockQuiz.init();
});

// Quiz Questions Data
const questions = [
    {
        question: "Ice cream or pizza?",
        answers: [
            { text: "Ice cream", traits: ["sweet", "indulgent", "comfort"] },
            { text: "Pizza", traits: ["social", "versatile", "satisfying"] }
        ]
    },
    {
        question: "Morning person or night owl?",
        answers: [
            { text: "Morning person", traits: ["energetic", "organized", "proactive"] },
            { text: "Night owl", traits: ["creative", "relaxed", "thoughtful"] }
        ]
    },
    {
        question: "Beach vacation or mountain adventure?",
        answers: [
            { text: "Beach vacation", traits: ["relaxed", "sunny", "social"] },
            { text: "Mountain adventure", traits: ["adventurous", "active", "nature"] }
        ]
    },
    {
        question: "Coffee or tea?",
        answers: [
            { text: "Coffee", traits: ["energetic", "bold", "fast-paced"] },
            { text: "Tea", traits: ["calm", "reflective", "gentle"] }
        ]
    },
    {
        question: "Books or movies?",
        answers: [
            { text: "Books", traits: ["imaginative", "thoughtful", "detailed"] },
            { text: "Movies", traits: ["visual", "social", "entertaining"] }
        ]
    },
    {
        question: "Dogs or cats?",
        answers: [
            { text: "Dogs", traits: ["loyal", "active", "outgoing"] },
            { text: "Cats", traits: ["independent", "mysterious", "calm"] }
        ]
    },
    {
        question: "City life or countryside?",
        answers: [
            { text: "City life", traits: ["dynamic", "social", "ambitious"] },
            { text: "Countryside", traits: ["peaceful", "grounded", "nature"] }
        ]
    },
    {
        question: "Sweet or savory snacks?",
        answers: [
            { text: "Sweet snacks", traits: ["optimistic", "playful", "indulgent"] },
            { text: "Savory snacks", traits: ["practical", "satisfying", "grounded"] }
        ]
    },
    {
        question: "Introvert or extrovert?",
        answers: [
            { text: "Introvert", traits: ["reflective", "focused", "independent"] },
            { text: "Extrovert", traits: ["social", "energetic", "outgoing"] }
        ]
    },
    {
        question: "Adventure or relaxation?",
        answers: [
            { text: "Adventure", traits: ["bold", "curious", "spontaneous"] },
            { text: "Relaxation", traits: ["calm", "content", "peaceful"] }
        ]
    },
    {
        question: "When making a big decision, you rely more on:",
        answers: [
            { text: "Logic and facts", traits: ["practical", "organized", "analytical"] },
            { text: "Intuition and feelings", traits: ["creative", "empathetic", "thoughtful"] }
        ]
    },
    {
        question: "If you had a free day, you would:",
        answers: [
            { text: "Plan it out with activities", traits: ["organized", "proactive", "energetic"] },
            { text: "Go with the flow", traits: ["spontaneous", "relaxed", "flexible"] }
        ]
    },
    {
        question: "When facing a problem, you prefer to:",
        answers: [
            { text: "Solve it alone first", traits: ["independent", "focused", "reflective"] },
            { text: "Discuss it with others", traits: ["social", "collaborative", "outgoing"] }
        ]
    },
    {
        question: "You value more in a friend:",
        answers: [
            { text: "Reliability and loyalty", traits: ["grounded", "loyal", "practical"] },
            { text: "Creativity and spontaneity", traits: ["creative", "playful", "adventurous"] }
        ]
    },
    {
        question: "When learning something new, you prefer:",
        answers: [
            { text: "Step-by-step instructions", traits: ["organized", "detailed", "methodical"] },
            { text: "Trial and error exploration", traits: ["curious", "bold", "spontaneous"] }
        ]
    },
    {
        question: "In a group project, you're more likely to:",
        answers: [
            { text: "Take the lead and organize", traits: ["proactive", "ambitious", "energetic"] },
            { text: "Support and contribute ideas", traits: ["collaborative", "thoughtful", "calm"] }
        ]
    },
    {
        question: "You feel more energized by:",
        answers: [
            { text: "New experiences and challenges", traits: ["adventurous", "curious", "dynamic"] },
            { text: "Familiar routines and comfort", traits: ["grounded", "peaceful", "content"] }
        ]
    },
    {
        question: "When someone disagrees with you, you:",
        answers: [
            { text: "Try to understand their perspective", traits: ["empathetic", "thoughtful", "calm"] },
            { text: "Stand firm on your position", traits: ["bold", "independent", "confident"] }
        ]
    },
    {
        question: "You make better decisions when you:",
        answers: [
            { text: "Take time to think it through", traits: ["reflective", "thoughtful", "organized"] },
            { text: "Trust your first instinct", traits: ["spontaneous", "bold", "intuitive"] }
        ]
    },
    {
        question: "When you're stressed, you tend to:",
        answers: [
            { text: "Seek support from others", traits: ["social", "collaborative", "empathetic"] },
            { text: "Withdraw and process alone", traits: ["independent", "reflective", "focused"] }
        ]
    },
    {
        question: "You prefer work that involves:",
        answers: [
            { text: "Creative expression and innovation", traits: ["creative", "imaginative", "bold"] },
            { text: "Structure and clear processes", traits: ["organized", "practical", "methodical"] }
        ]
    },
    {
        question: "When it comes to goals, you:",
        answers: [
            { text: "Set long-term plans and stick to them", traits: ["organized", "proactive", "ambitious"] },
            { text: "Adapt goals as circumstances change", traits: ["flexible", "spontaneous", "thoughtful"] }
        ]
    },
    {
        question: "You're more motivated by:",
        answers: [
            { text: "External recognition and achievement", traits: ["ambitious", "dynamic", "outgoing"] },
            { text: "Personal satisfaction and growth", traits: ["reflective", "independent", "thoughtful"] }
        ]
    },
    {
        question: "When meeting new people, you:",
        answers: [
            { text: "Feel energized and excited", traits: ["social", "outgoing", "energetic"] },
            { text: "Feel cautious and reserved", traits: ["reflective", "independent", "calm"] }
        ]
    },
    {
        question: "You handle change by:",
        answers: [
            { text: "Embracing it enthusiastically", traits: ["adventurous", "spontaneous", "bold"] },
            { text: "Adjusting gradually and carefully", traits: ["thoughtful", "organized", "grounded"] }
        ]
    },
    {
        question: "In conversations, you prefer:",
        answers: [
            { text: "Deep, meaningful discussions", traits: ["thoughtful", "reflective", "empathetic"] },
            { text: "Light, fun interactions", traits: ["playful", "social", "optimistic"] }
        ]
    },
    {
        question: "You're more likely to:",
        answers: [
            { text: "Follow established rules and traditions", traits: ["grounded", "practical", "organized"] },
            { text: "Question and challenge the status quo", traits: ["curious", "bold", "independent"] }
        ]
    },
    {
        question: "When you have free time, you prefer:",
        answers: [
            { text: "Productive activities and learning", traits: ["proactive", "ambitious", "energetic"] },
            { text: "Rest and relaxation", traits: ["calm", "peaceful", "content"] }
        ]
    },
    {
        question: "You make a better impact by:",
        answers: [
            { text: "Leading and inspiring others", traits: ["dynamic", "outgoing", "ambitious"] },
            { text: "Supporting and helping quietly", traits: ["empathetic", "thoughtful", "calm"] }
        ]
    }
];

// Quiz State
let currentQuestion = 0;
let answers = []; // Array to store answers by question index
let traitCounts = {};
let userName = '';

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const backBtn = document.getElementById('back-btn');
const nameInput = document.getElementById('name-input');
const nameError = document.getElementById('name-error');
const userNameDisplay = document.getElementById('user-name-display');
const questionText = document.getElementById('question-text');
const questionNumber = document.getElementById('question-number');
const answersContainer = document.getElementById('answers-container');
const progressFill = document.getElementById('progress-fill');
const personaName = document.getElementById('persona-name');
const personaDescription = document.getElementById('persona-description');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);
backBtn.addEventListener('click', goToPreviousQuestion);

// Start Quiz
function startQuiz() {
    // Get and validate name
    const name = nameInput.value.trim();
    
    if (!name) {
        nameError.textContent = 'Please enter your name to continue';
        nameInput.style.borderColor = '#e74c3c';
        nameInput.focus();
        return;
    }
    
    // Clear any previous errors
    nameError.textContent = '';
    nameInput.style.borderColor = '#e0e0e0';
    
    // Store user name
    userName = name;
    
    currentQuestion = 0;
    answers = new Array(questions.length).fill(null); // Initialize with null for each question
    traitCounts = {};
    
    welcomeScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    showQuestion();
}

// Go to Previous Question
function goToPreviousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

// Show Current Question
function showQuestion() {
    const question = questions[currentQuestion];
    
    questionText.textContent = question.question;
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    
    // Show/hide back button
    if (currentQuestion === 0) {
        backBtn.style.display = 'none';
    } else {
        backBtn.style.display = 'block';
    }
    
    // Clear previous answers
    answersContainer.innerHTML = '';
    
    // Get previously selected answer for this question
    const previousAnswer = answers[currentQuestion];
    
    // Create answer buttons
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer.text;
        
        // Highlight if this was the previously selected answer
        if (previousAnswer && previousAnswer.text === answer.text) {
            button.classList.add('selected');
        }
        
        button.addEventListener('click', () => selectAnswer(answer));
        answersContainer.appendChild(button);
    });
}

// Select Answer
function selectAnswer(answer) {
    // Remove old answer's traits if this question was already answered
    const oldAnswer = answers[currentQuestion];
    if (oldAnswer) {
        oldAnswer.traits.forEach(trait => {
            traitCounts[trait] = (traitCounts[trait] || 0) - 1;
            if (traitCounts[trait] <= 0) {
                delete traitCounts[trait];
            }
        });
    }
    
    // Store new answer at current question index
    answers[currentQuestion] = answer;
    
    // Add new answer's traits
    answer.traits.forEach(trait => {
        traitCounts[trait] = (traitCounts[trait] || 0) + 1;
    });
    
    // Move to next question or show results
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        setTimeout(() => {
            showQuestion();
        }, 300);
    } else {
        setTimeout(() => {
            showResults();
        }, 300);
    }
}

// Generate Persona
function generatePersona() {
    // Get top traits
    const sortedTraits = Object.entries(traitCounts)
        .sort((a, b) => b[1] - a[1])
        .map(entry => entry[0]);
    
    // Persona definitions based on trait combinations
    const personas = [
        {
            name: "The Sweet Dreamer",
            traits: ["sweet", "optimistic", "playful", "indulgent"],
            description: "You're a delightful optimist who finds joy in life's simple pleasures. You have a sunny disposition and love to spread positivity wherever you go. Your sweet nature makes you a natural comfort to those around you."
        },
        {
            name: "The Bold Explorer",
            traits: ["adventurous", "bold", "curious", "spontaneous"],
            description: "You're an adventurous spirit who's always ready for the next challenge. Your curiosity drives you to explore new places and experiences. Life with you is never boring - you bring excitement and spontaneity to everything you do."
        },
        {
            name: "The Thoughtful Sage",
            traits: ["reflective", "thoughtful", "calm", "peaceful"],
            description: "You're a deep thinker who values quiet moments and meaningful connections. Your reflective nature helps you see things from different perspectives. People appreciate your wisdom and calm presence."
        },
        {
            name: "The Social Dynamo",
            traits: ["social", "energetic", "outgoing", "dynamic"],
            description: "You're the life of the party and thrive in social settings. Your energy is contagious, and you have a natural ability to bring people together. You're always up for new experiences and love being around others."
        },
        {
            name: "The Nature Enthusiast",
            traits: ["nature", "grounded", "peaceful", "active"],
            description: "You have a deep connection with nature and find peace in the great outdoors. You're grounded and appreciate the simple beauty of the world around you. Your active lifestyle keeps you healthy and happy."
        },
        {
            name: "The Creative Visionary",
            traits: ["creative", "imaginative", "mysterious", "thoughtful"],
            description: "You have a rich inner world and a creative spirit that sets you apart. Your imagination knows no bounds, and you see possibilities where others see limitations. You bring unique perspectives to everything you do."
        },
        {
            name: "The Balanced Optimist",
            traits: ["calm", "content", "satisfying", "grounded"],
            description: "You've found the perfect balance in life - content with what you have while still open to new experiences. Your grounded nature keeps you centered, and your optimistic outlook helps you navigate life's challenges with grace."
        },
        {
            name: "The Energetic Go-Getter",
            traits: ["energetic", "proactive", "organized", "ambitious"],
            description: "You're a high-achiever who's always on the move. Your energy and organization skills help you accomplish your goals efficiently. You're a natural leader who inspires others with your drive and determination."
        }
    ];
    
    // Find best matching persona
    let bestMatch = personas[0];
    let bestScore = 0;
    
    personas.forEach(persona => {
        let score = 0;
        persona.traits.forEach(trait => {
            if (sortedTraits.includes(trait)) {
                score += traitCounts[trait] || 0;
            }
        });
        
        if (score > bestScore) {
            bestScore = score;
            bestMatch = persona;
        }
    });
    
    // If no strong match, create a custom persona based on top traits
    if (bestScore < 3) {
        const topTrait1 = sortedTraits[0] || "balanced";
        const topTrait2 = sortedTraits[1] || "unique";
        const topTrait3 = sortedTraits[2] || "special";
        
        return {
            name: "The Unique Individual",
            description: `You're a one-of-a-kind person with a ${topTrait1} and ${topTrait2} personality. Your ${topTrait3} nature makes you stand out from the crowd. You have a special way of seeing the world that's all your own.`
        };
    }
    
    return bestMatch;
}

// Show Results
function showResults() {
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    const persona = generatePersona();
    
    // Display user name
    userNameDisplay.textContent = userName;
    
    // Personalize persona description with user's name
    personaName.textContent = persona.name;
    personaDescription.textContent = persona.description;
    
    // Store quiz data
    storeQuizData(persona);
}

// Store Quiz Data
function storeQuizData(persona) {
    // Prepare answer data
    const answerData = answers.map((answer, index) => ({
        questionNumber: index + 1,
        question: questions[index].question,
        answer: answer.text,
        traits: answer.traits
    }));
    
    // Create data object
    const quizData = {
        id: Date.now() + Math.random(), // Unique ID
        timestamp: new Date().toISOString(),
        name: userName,
        persona: persona.name,
        personaDescription: persona.description,
        answers: answerData,
        traitCounts: { ...traitCounts }
    };
    
    // Get existing data from localStorage
    let allData = [];
    try {
        const stored = localStorage.getItem('quizData');
        if (stored) {
            allData = JSON.parse(stored);
        }
    } catch (e) {
        console.error('Error reading stored data:', e);
    }
    
    // Add new data
    allData.push(quizData);
    
    // Save back to localStorage
    try {
        localStorage.setItem('quizData', JSON.stringify(allData));
    } catch (e) {
        console.error('Error saving data:', e);
        // If storage is full, show warning
        alert('Unable to save data. Local storage may be full.');
    }
}

// Get All Quiz Data
function getAllQuizData() {
    try {
        const stored = localStorage.getItem('quizData');
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error('Error reading data:', e);
        return [];
    }
}

// Export Data as JSON
function exportDataAsJSON() {
    const data = getAllQuizData();
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quiz-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// Export Data as CSV
function exportDataAsCSV() {
    const data = getAllQuizData();
    
    // CSV Headers
    let csv = 'Name,Timestamp,Persona,';
    for (let i = 1; i <= questions.length; i++) {
        csv += `Q${i},`;
    }
    csv += '\n';
    
    // CSV Rows
    data.forEach(entry => {
        csv += `"${entry.name}",${entry.timestamp},"${entry.persona}",`;
        entry.answers.forEach(answer => {
            csv += `"${answer.answer}",`;
        });
        csv += '\n';
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quiz-data-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

// Restart Quiz
function restartQuiz() {
    resultsScreen.classList.remove('active');
    welcomeScreen.classList.add('active');
    
    // Clear name input
    nameInput.value = '';
    nameError.textContent = '';
    nameInput.style.borderColor = '#e0e0e0';
    
    currentQuestion = 0;
    answers = [];
    traitCounts = {};
    userName = '';
}

// Allow Enter key to start quiz
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        startQuiz();
    }
});

// Clear error when user starts typing
nameInput.addEventListener('input', () => {
    if (nameError.textContent) {
        nameError.textContent = '';
        nameInput.style.borderColor = '#e0e0e0';
    }
});


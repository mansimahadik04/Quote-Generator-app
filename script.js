const quotes = [
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
    { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
    { text: "Success doesn't come to you, you go to it.", author: "Marva Collins" },
    { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "Great things never come from comfort zones.", author: "Unknown" }
];

function generateQuote() {
    const quoteText = document.getElementById("quote");
    const authorText = document.getElementById("author");

    const randomIndex = Math.floor(Math.random() * quotes.length);

    quoteText.innerText = `"${quotes[randomIndex].text}"`;
    authorText.innerText = `- ${quotes[randomIndex].author}`;

    // Optional: change background color randomly
    document.body.style.background = 
        `hsl(${Math.random() * 360}, 70%, 60%)`;
}

// Auto-generate a quote when page loads
generateQuote();
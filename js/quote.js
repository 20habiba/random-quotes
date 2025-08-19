const quotes = [
    { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
    { text: "Don’t be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
    { text: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson" },
    { text: "Opportunities don't happen. You create them.", author: "Chris Grosser" },
    { text: "Success is not in what you have, but who you are.", author: "Bo Bennett" }
];
const quoteText = document.querySelector(".quote");
const quoteAuthor = document.querySelector(".sayer");
const newQuoteBtn = document.getElementById("newQuoteGen");

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    
    quoteText.textContent = `"${randomQuote.text}"`;
    quoteAuthor.textContent = `—${randomQuote.author}`;
}
newQuoteBtn.addEventListener("click", generateQuote);
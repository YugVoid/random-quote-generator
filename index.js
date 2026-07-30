const quoteText = document.getElementById("quote");
const generateBtn = document.getElementById("generate-btn");
const author = document.getElementById('quote-author');
async function showRandomQuote() {
  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();
    quoteText.textContent = data.quote;
    author.textContent = data.author;
  } catch (error) {
    quoteText.textContent = "Failed to load quote.";
  }
}

generateBtn.addEventListener("click", showRandomQuote);

showRandomQuote();

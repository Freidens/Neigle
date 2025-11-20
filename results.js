const apiKey = 'AIzaSyDUl3jlTGW0q9K9vTeNe1qoA0wlVhzT0zs';
const cx = '05420c7f063f6455f';

const params = new URLSearchParams(window.location.search);
const query = params.get('q');

async function searchGoogle(userInput) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = 'Searching...';

    const url = `https://www.googleapis.com/customsearch/v1?key=${apiKey}&cx=${cx}&q=${encodeURIComponent(userInput)}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        resultsContainer.innerHTML = '';

    if (!data.items || data.items.length === 0) {
        resultsContainer.innerHTML = '<p>No results found.</p>';
        return;
    }

    data.items.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('result');

        div.innerHTML = `
        <a href="${item.link}" target="_blank">${item.title}</a>
        <p>${item.snippet}</p>`;

        resultsContainer.appendChild(div);
    });
    } catch (err) {
    console.error(err);
    resultsContainer.innerHTML = '<p>Error fetching results.</p>';
    }
}

    if (query) {
        searchGoogle(query);
    }
    else {
        document.getElementById('results').innerHTML = 'No query provided.';
    }
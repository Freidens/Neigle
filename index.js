document.getElementById('searchBtn').addEventListener('click', () => {
    const query = document.getElementById('searchInput').value.trim();
    
    if (query) {
    window.open(`results.html?q=${encodeURIComponent(query)}`, '_blank');
    }
})
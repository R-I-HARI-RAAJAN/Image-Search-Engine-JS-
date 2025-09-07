const UNSPLASH_API_KEY = '6EegD81heRhJXcIxgKJySNqayflBotHyPxyS6Ay8SCk'; 

async function searchImages() {
  const query = document.getElementById('searchInput').value.trim();
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';

  if (query === '') {
    alert('Please enter a search term.');
    return;
  }

  const url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${UNSPLASH_API_KEY}&per_page=10`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.results.length === 0) {
      resultsDiv.innerHTML = '<p>No results found.</p>';
      return;
    }


    data.results.forEach((image) => {
      const card = document.createElement('div');
      card.className = 'image-card';
      const img = document.createElement('img');
      img.src = image.urls.regular; 
      img.alt = image.alt_description || 'Image from Unsplash';
      card.appendChild(img);
      resultsDiv.appendChild(card);
    });
  } catch (error) {
    console.error('Error fetching data from Unsplash API:', error);
    alert('Error fetching data. Please try again later.');
  }
}


class CafeReviewCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const name = this.getAttribute('name');
    const rating = this.getAttribute('rating');
    const review = this.getAttribute('review');

    this.shadowRoot.innerHTML = `
      <style>
        .review-card {
          background: var(--secondary-color, #ffffff);
          border-radius: 12px;
          box-shadow: 0 8px 20px var(--shadow-color, rgba(0, 0, 0, 0.1));
          padding: 20px;
          transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
          color: var(--text-color, #333);
        }
        .review-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 28px var(--shadow-color, rgba(0, 0, 0, 0.15));
        }
        h3 {
          margin: 0 0 10px;
          font-size: 1.4rem;
          color: var(--primary-color, #ff6f61);
          font-weight: 600;
        }
        .rating {
          font-size: 1.1rem;
          font-weight: 700;
          color: #f5b041;
          margin-bottom: 15px;
        }
        p {
          margin: 0;
          font-size: 1rem;
          line-height: 1.5;
        }
      </style>
      <div class="review-card">
        <h3>${name}</h3>
        <div class="rating">Rating: ${rating} / 5</div>
        <p>${review}</p>
      </div>
    `;
  }
}

customElements.define('cafe-review-card', CafeReviewCard);

document.addEventListener('DOMContentLoaded', () => {
  const reviewForm = document.getElementById('review-form');
  const reviewsContainer = document.getElementById('reviews-container');
  const themeToggle = document.getElementById('theme-toggle');

  // Theme Logic
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  themeToggle.textContent = currentTheme === 'light' ? 'Dark Mode' : 'Light Mode';

  themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'light') {
      theme = 'dark';
      themeToggle.textContent = 'Light Mode';
    } else {
      theme = 'light';
      themeToggle.textContent = 'Dark Mode';
    }
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  });

  const getReviews = () => {
    return JSON.parse(localStorage.getItem('cafeReviews')) || [];
  };

  const saveReviews = (reviews) => {
    localStorage.setItem('cafeReviews', JSON.stringify(reviews));
  };

  const renderReviews = () => {
    reviewsContainer.innerHTML = '';
    const reviews = getReviews();
    reviews.forEach(review => {
      const reviewCard = document.createElement('cafe-review-card');
      reviewCard.setAttribute('name', review.name);
      reviewCard.setAttribute('rating', review.rating);
      reviewCard.setAttribute('review', review.review);
      reviewsContainer.appendChild(reviewCard);
    });
  };

  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cafe-name').value;
    const rating = document.getElementById('cafe-rating').value;
    const review = document.getElementById('cafe-review').value;

    const reviews = getReviews();
    reviews.push({ name, rating, review });
    saveReviews(reviews);
    renderReviews();

    reviewForm.reset();
  });

  renderReviews(); 
});

const reviews = [
  {
    title: "Inception",
    image: "image copy.png",
    rating: "⭐⭐⭐⭐⭐",
    review: "Mind-blowing movie with crazy ideas about dreams!"
  },
  {
    title: "Avengers: Endgame",
    image: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg",
    rating: "⭐⭐⭐⭐⭐",
    review: "Epic ending for Marvel fans. Emotional and action-packed!"
  },
  {
    title: "The Dark Knight",
    image: "image.png",
    rating: "⭐⭐⭐⭐⭐",
    review: "Best Joker ever. Legendary performance by Heath Ledger."
  }
];

const container = document.getElementById("reviewsContainer");

reviews.forEach(movie => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${movie.image}" alt="${movie.title}">
    <div class="title">${movie.title}</div>
    <div class="rating">${movie.rating}</div>
    <div class="review">${movie.review}</div>
  `;

  container.appendChild(card);
});
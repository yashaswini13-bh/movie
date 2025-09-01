// src/data.js
export const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    rating: 4.8,
    description: "A skilled thief is given a chance at redemption if he can successfully perform inception.",
    image: "https://m.media-amazon.com/images/I/51nbVEuw1HL.jpg",
    reviews: [
      { user: "Alice", comment: "Mind-blowing movie!", rating: 5 },
      { user: "Bob", comment: "A bit confusing but great!", rating: 4 }
    ]
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    genre: "Adventure",
    rating: 4.7,
    description: "A team of explorers travel through a wormhole in space in an attempt to save humanity.",
    image: "https://m.media-amazon.com/images/I/71nDPy1cxaL._AC_SY679_.jpg",
    reviews: []
  }
];

const books = [
  {
    title: "Harry Potter & the Sorcerer’s Stone",
    author: "J.K. Rowling",
    cover: "https://ew.com/thmb/YQxAH-NPhI_iGXWd6WxjqPB-VzU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/minalima-hp1-3d_hires-2000-943eb25b21d64bbdbd6487c4bc6f59f0.jpg",
    rating: 4.9,
    reviews: [
      "Absolutely magical! The world-building is incredible.",
      "A perfect start to the Harry Potter series. Loved the characters!",
      "Still one of my favorite books to re-read as an adult.",
      "Hogwarts feels so real — I wish I could study there!"
    ]
  },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    cover: "https://www.maplepress.co.in/cdn/shop/products/thegreatgatsby_700x700.jpg?v=1650952292",
    rating: 4.5,
    reviews: [
      "A timeless classic with stunning prose.",
      "Loved the themes of ambition and illusion.",
      "Beautifully written and deeply tragic."
    ]
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    cover: "https://bfbooks.com/cdn/shop/files/To_Kill_a_Mockingbird_Harper_Lee_processed.jpg?v=1751405957&width=2400",
    rating: 4.8,
    reviews: [
      "Powerful story about justice and morality.",
      "Scout’s narration is both innocent and wise.",
      "An essential read for everyone."
    ]
  },
  {
    title: "1984",
    author: "George Orwell",
    cover: "https://i.pinimg.com/736x/bd/29/34/bd293499ee09b8fa4182f2ae24d83133.jpg",
    rating: 4.7,
    reviews: [
      "A chilling vision of the future.",
      "Still relevant and thought-provoking.",
      "Big Brother is unforgettable."
    ]
  },
  {
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT68tZyik0TQHCJwgEBJyVaXzehHcDhkeClzgBIKKzExltyMyUSO_hq4hw_F3VpKkYmenc&usqp=CAU",
  rating: 4.6,
  reviews: [
    "An adventurous and heart-warming tale.",
    "Bilbo’s journey is pure magic.",
    "Loved every chapter!"
  ]
},
{
  title: "The Alchemist",
  author: "Paulo Coelho",
  cover: "https://res.cloudinary.com/jerrick/image/upload/c_scale,f_jpg,q_auto/6851fb187dc531001dbba471.jpg",
  rating: 4.4,
  reviews: [
    "A beautiful fable about following your dreams.",
    "Simple yet deep – stayed with me.",
    "Inspiring in every way."
  ]
},
{
  title: "Pride and Prejudice",
  author: "Jane Austen",
  cover: "https://devontrevarrowflaherty.com/wp-content/uploads/2023/02/pride-and-prejudice.jpg",
  rating: 4.5,
  reviews: [
    "Witty, charming and timeless.",
    "Elizabeth Bennet is such a strong character.",
    "Love and society in perfect balance."
  ]
},
{
  title: "Catcher in the Rye",
  author: "J.D. Salinger",
  cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY3381cq3Y_osd58BXDgQsKtOYGVXEG0z4uAMrw73tY8r7peNCAXRnk9VsKguGWnmia6M&usqp=CAU",
  rating: 4.2,
  reviews: [
    "A deep and emotional journey of teenage confusion and identity.",
    "Holden Caulfield’s voice feels so real and relatable.",
    "Classic coming-of-age story that still resonates today."
  ]
},
{
  title: "The Lion, the Witch & the Wardrobe",
  author: "C.S. Lewis",
  cover: "https://m.media-amazon.com/images/I/81N3dK1fIIL.jpg",
  rating: 4.5,
  reviews: [
    "A magical world beautifully told.",
    "Great for children and adults alike.",
    "Timeless adventure filled with imagination and lessons."
  ]
},
{
  title: "The Da Vinci Code",
  author: "Dan Brown",
  cover: "https://m.media-amazon.com/images/I/71r1CyikDaL._AC_UF1000,1000_QL80_.jpg",
  rating: 4.4,
  reviews: [
    "A thrilling mystery with historical twists.",
    "Keeps you hooked till the last page.",
    "Perfect mix of art, history, and suspense."
  ]
},
{
  title: "Atomic Habits",
  author: "James Clear",
  cover: "https://images.squarespace-cdn.com/content/v1/64ed3ae40bf13a2c8728087c/6934b263-dc85-43cc-ab14-cbf74081c2a2/9781847941831-3.jpg",
  rating: 4.8,
  reviews: [
    "Simple ideas explained with powerful examples.",
    "Helped me build better daily habits.",
    "A must-read for self-improvement lovers."
  ]
},
{
  title: "Think and Grow Rich",
  author: "Napoleon Hill",
  cover: "https://thebookishowl.in/wp-content/uploads/2025/04/67efaf05a480d7391.jpg",
  rating: 4.7,
  reviews: [
    "Timeless lessons on mindset and success.",
    "Still relevant even today.",
    "Inspiring and thought-provoking."
  ]
},
{
  title: "Rich Dad Poor Dad",
  author: "Robert Kiyosaki",
  cover: "https://www.bookishadda.com/cdn/shop/files/240_1f619642-5185-4dc5-8489-4c4bcb27c876.png?v=1701691051&width=1920",
  rating: 4.6,
  reviews: [
    "Changed the way I think about money.",
    "Great for beginners in financial literacy.",
    "Very motivating and practical."
  ]
},

{
  title: "The Psychology of Money",
  author: "Morgan Housel",
  cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGBc703q0sYNdxUXgZxzgiN-I0pW_pPD7j0Q&s",
  rating: 4.7,
  reviews: [
    "Money explained through human behavior.",
    "Short stories, big lessons.",
    "Extremely easy to understand."
  ]
},

{
  title: "The Power of Now",
  author: "Eckhart Tolle",
  cover: "https://images-eu.ssl-images-amazon.com/images/I/51d7LooDKlL._AC_UL210_SR210,210_.jpg",
  rating: 4.5,
  reviews: [
    "Calming and deeply spiritual.",
    "Helps you live in the present moment.",
    "A book you read slowly and reflect on."
  ]
},

{
  title: "Ikigai",
  author: "Héctor García & Francesc Miralles",
  cover: "https://m.media-amazon.com/images/I/81l3rZK4lnL._AC_UF1000,1000_QL80_.jpg",
  rating: 4.4,
  reviews: [
    "Beautiful concept about purpose in life.",
    "Peaceful and inspiring read.",
    "Encourages a balanced lifestyle."
  ]
},

{
  title: "Deep Work",
  author: "Cal Newport",
  cover: "https://m.media-amazon.com/images/I/71din4TLubL._UF1000,1000_QL80_.jpg",
  rating: 4.6,
  reviews: [
    "Boosted my focus and productivity.",
    "Very useful for students and professionals.",
    "Practical techniques that actually work."
  ]
},

{
  title: "Sapiens: A Brief History of Humankind",
  author: "Yuval Noah Harari",
  cover:"https://www.ynharari.com/wp-content/uploads/2017/01/sapiens.png",
  rating: 4.7,
  reviews: [
    "Mind-blowing perspective on human history.",
    "Makes you question everything.",
    "Well-researched and engaging."
  ]
},

{
  title: "Can't Hurt Me",
  author: "David Goggins",
  cover: "https://miro.medium.com/1*JLiObem4S8ngIsj7zsToGQ.jpeg",
  rating: 4.8,
  reviews: [
    "Extremely motivating and raw.",
    "Pushes you beyond your limits.",
    "Perfect for mental toughness."
  ]
},

{
  title: "Man's Search for Meaning",
  author: "Viktor E. Frankl",
  cover: "https://www.ranjanirao.com/wp-content/uploads/Mans-search-for-meaning.jpg",
  rating: 4.8,
  reviews: [
    "Deeply emotional and inspiring.",
    "Makes you value life more.",
    "A book that stays with you forever."
  ]
}



];


const bookGrid = document.getElementById('bookGrid');
const searchInput = document.getElementById('searchInput');

function displayBooks(filteredBooks) {
  bookGrid.innerHTML = '';

  
  if (filteredBooks.length === 0) {
    bookGrid.innerHTML = `
      <div class="no-results">
        <p> No books found for your search.</p>
      </div>
    `;
    return;
  }


  filteredBooks.forEach((book, index) => {
    const card = document.createElement('div');
    card.classList.add('book-card');

    card.innerHTML = `
      <img src="${book.cover}" alt="${book.title}" class="book-cover" />
      <div class="book-info">
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        <p class="rating">${book.rating.toFixed(1)}</p>
      </div>
      <button class="view-reviews" data-index="${index}">View Reviews</button>
      <div class="review-section" id="reviews-${index}" style="display: none;">
        ${book.reviews.map(r => `<p class="review">${r}</p>`).join('')}
      </div>
    `;

    bookGrid.appendChild(card);
  });
}


searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const filtered = books.filter(
    book =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query)
  );
  displayBooks(filtered);
});


bookGrid.addEventListener('click', e => {
  if (e.target.classList.contains('view-reviews')) {
    const index = e.target.dataset.index;
    const section = document.getElementById(`reviews-${index}`);

    if (section.style.display === 'none') {
      section.style.display = 'block';
      e.target.textContent = 'Hide Reviews';
    } else {
      section.style.display = 'none';
      e.target.textContent = 'View Reviews';
    }
  }
});


displayBooks(books);

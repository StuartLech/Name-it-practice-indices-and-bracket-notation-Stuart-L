let booksMovies = [
["Harry Potter", "Star Wars", "Lord of The Rings"],
["Shawshank Redemption", "To Kill a Mockingbird", "The Great Gatsby"],
["The Hunger Games", "Wolf of Wall Street", "The Dark Knight"]
];
  
  console.log(booksMovies[0][0]);
  console.log(booksMovies[0][1]);
  console.log(booksMovies[0][2]);
  console.log(booksMovies[1][0]);
  console.log(booksMovies[1][1]);
  console.log(booksMovies[1][2]);
  console.log(booksMovies[2][0]);
  console.log(booksMovies[2][1]);
  console.log(booksMovies[2][2]);
  
  let row = 0;
  let item = 0;
  console.log(booksMovies[row][item]);
  
  row = 1;
  item = 2;
  console.log(booksMovies[row][item]);
  
  row = 2;
  item = 1;
  console.log(booksMovies[row][item]);
  
  let secondShelf = 1;
  for (let i = 0; i < booksMovies[secondShelf].length; i++) {
    console.log(booksMovies[secondShelf][i]);
  }
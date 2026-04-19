let library = [
  ["Harry Potter", "Inception"],                  // 2 items
  ["The Hobbit", "Interstellar", "The Matrix"],   // 3 items
  ["Avengers", "Titanic", "Frozen", "Lion King"]  // 4 items
];

//Acess using bracket notation
console.log(library[0][0]);
console.log(library[0][1]);

console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);

console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);
console.log(library[2][3]);

//Acess using variables
let row = 0;
let item = 0;
console.log(library[row][item]);
item = 1;
console.log(library[row][item]);

row = 1;
item = 0;
console.log(library[row][item]);
item = 1;
console.log(library[row][item]);
item = 2;
console.log(library[row][item]);

row = 2;
item = 0;
console.log(library[row][item]);
item = 1;
console.log(library[row][item]);
item = 2;
console.log(library[row][item]);
item = 3;
console.log(library[row][item]);

//for loop
for (let i = 0; i < library[1].length; i++) {
  console.log(library[1][i]);
}

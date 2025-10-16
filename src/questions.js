export const questions = [
  // 1️⃣ For Loops (Logic Building)
  {
    id: 1,
    category: "For Loops",
    title: "Print all multiples of 4 between 10 and 40",
    description: "Fill in the blanks to print numbers from 1 to 5",
    initialCode: `for (let i = 10; i <= 40; i++) {
  if () {
    console.log(i);
  }
}`,
    solution: `for (let i = 10; i <= 40; i++) {
  if (i % 4 === 0) {
    console.log(i);
  }
}`,
    expectedOutput: ["12", "16", "20", "24", "28", "32", "36", "40"],
    hints: ["Check if i is divisible by 4", "Use the modulo operator %"]
  },
  {
    id: 2,
    category: "For Loops",
    title: "Print squares of numbers from 1–7",
    description: "Print the square of each number",
    initialCode: `for (let i = 1; i <= 7; i++) {
  console.log();
}`,
    solution: `for (let i = 1; i <= 7; i++) {
  console.log(i * i);
}`,
    hints: ["Multiply i by itself", "You can also use i ** 2"]
  },
  {
    id: 3,
    category: "For Loops",
    title: "Print numbers divisible by both 3 and 5 up to 50",
    description: "Find numbers divisible by both 3 and 5",
    initialCode: `for (let i = 1; i <= 50; i++) {
  if () console.log(i);
}`,
    solution: `for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) console.log(i);
}`,
    hints: ["Use && to check both conditions", "Check i % 3 === 0 and i % 5 === 0"]
  },
  {
    id: 4,
    category: "For Loops",
    title: "Print the first 10 odd numbers in one line",
    description: "Create a string with the first 10 odd numbers",
    initialCode: `let output = "";
for (let i = 1; ; i += 2) {
  output += i + " ";
}
console.log(output);`,
    solution: `let output = "";
for (let i = 1; i <= 19; i += 2) {
  output += i + " ";
}
console.log(output);`,
    hints: ["First 10 odd numbers: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19", "i should go up to 19"]
  },
  {
    id: 5,
    category: "For Loops",
    title: "Print a countdown timer from 5 to 0 with a message",
    description: "Display countdown from 5 to 0",
    initialCode: `for (let i = 5; i >= 0; i--) {
  console.log(\`Countdown: \${}\`);
}`,
    solution: `for (let i = 5; i >= 0; i--) {
  console.log(\`Countdown: \${i}\`);
}`,
    hints: ["Just use the variable i"]
  },

  // 2️⃣ If-Else Within For Loop
  {
    id: 6,
    category: "If-Else Within For Loop",
    title: "Print numbers 1–15, labeling each as 'small' (<10) or 'large' (≥10)",
    description: "Label numbers as small or large",
    initialCode: `for (let i = 1; i <= 15; i++) {
  if () {
    console.log(\`\${i} is small\`);
  } else {
    console.log(\`\${i} is large\`);
  }
}`,
    solution: `for (let i = 1; i <= 15; i++) {
  if (i < 10) {
    console.log(\`\${i} is small\`);
  } else {
    console.log(\`\${i} is large\`);
  }
}`,
    hints: ["Check if i is less than 10"]
  },
  {
    id: 7,
    category: "If-Else Within For Loop",
    title: "Print 'odd square' for odd numbers and 'even cube' for even numbers between 1–10",
    description: "Calculate square for odd, cube for even",
    initialCode: `for (let i = 1; i <= 10; i++) {
  if () console.log(i ** 3);
  else console.log(i ** 2);
}`,
    solution: `for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) console.log(i ** 3);
  else console.log(i ** 2);
}`,
    hints: ["Check if i is even using i % 2 === 0"]
  },
  {
    id: 8,
    category: "If-Else Within For Loop",
    title: "Print 'hot' for temperatures above 30, 'cold' for below 15, else 'moderate'",
    description: "Classify temperatures",
    initialCode: `const temps = [10, 22, 33, 40, 18, 5];
for (let i = 0; i < temps.length; i++) {
  if () console.log("hot");
  else if () console.log("cold");
  else console.log("moderate");
}`,
    solution: `const temps = [10, 22, 33, 40, 18, 5];
for (let i = 0; i < temps.length; i++) {
  if (temps[i] > 30) console.log("hot");
  else if (temps[i] < 15) console.log("cold");
  else console.log("moderate");
}`,
    hints: ["Check temps[i] for each condition"]
  },
  {
    id: 9,
    category: "If-Else Within For Loop",
    title: "Print grades based on score (A: ≥90, B: 80–89, C: 70–79, F: below 70)",
    description: "Assign letter grades",
    initialCode: `const scores = [95, 82, 68, 70, 88];
for (let i = 0; i < scores.length; i++) {
  if () console.log("A");
  else if () console.log("B");
  else if () console.log("C");
  else console.log("F");
}`,
    solution: `const scores = [95, 82, 68, 70, 88];
for (let i = 0; i < scores.length; i++) {
  if (scores[i] >= 90) console.log("A");
  else if (scores[i] >= 80) console.log("B");
  else if (scores[i] >= 70) console.log("C");
  else console.log("F");
}`,
    hints: ["Check scores[i] >= 90 for A, >= 80 for B, >= 70 for C"]
  },

  // 3️⃣ Continue
  {
    id: 10,
    category: "Continue",
    title: "Print numbers 1–15, skipping multiples of 3",
    description: "Skip multiples of 3",
    initialCode: `for (let i = 1; i <= 15; i++) {
  if () continue;
  console.log(i);
}`,
    solution: `for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0) continue;
  console.log(i);
}`,
    hints: ["Check if i is divisible by 3"]
  },
  {
    id: 11,
    category: "Continue",
    title: "Print only negative numbers from array",
    description: "Skip positive numbers",
    initialCode: `const arr = [-2, 4, -7, 8, -1, 10];
for (let i = 0; i < arr.length; i++) {
  if () continue;
  console.log(arr[i]);
}`,
    solution: `const arr = [-2, 4, -7, 8, -1, 10];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] >= 0) continue;
  console.log(arr[i]);
}`,
    hints: ["Skip when arr[i] is >= 0"]
  },
  {
    id: 12,
    category: "Continue",
    title: "Skip students whose score is below 60",
    description: "Print only passing scores",
    initialCode: `const scores = [85, 59, 77, 90, 45];
for (let i = 0; i < scores.length; i++) {
  if () continue;
  console.log("Passed:", scores[i]);
}`,
    solution: `const scores = [85, 59, 77, 90, 45];
for (let i = 0; i < scores.length; i++) {
  if (scores[i] < 60) continue;
  console.log("Passed:", scores[i]);
}`,
    hints: ["Skip when scores[i] < 60"]
  },
  {
    id: 13,
    category: "Continue",
    title: "Print all fruits except those starting with 'B'",
    description: "Skip fruits starting with B",
    initialCode: `const fruits = ["Apple", "Banana", "Cherry", "Blueberry", "Mango"];
for (let i = 0; i < fruits.length; i++) {
  if (fruits[i].startsWith()) continue;
  console.log(fruits[i]);
}`,
    solution: `const fruits = ["Apple", "Banana", "Cherry", "Blueberry", "Mango"];
for (let i = 0; i < fruits.length; i++) {
  if (fruits[i].startsWith("B")) continue;
  console.log(fruits[i]);
}`,
    hints: ["Use startsWith with 'B'"]
  },
  {
    id: 14,
    category: "Continue",
    title: "Print words longer than 4 letters only",
    description: "Skip short words",
    initialCode: `const words = ["hi", "world", "code", "javascript"];
for (let i = 0; i < words.length; i++) {
  if (words[i].length <= ) continue;
  console.log(words[i]);
}`,
    solution: `const words = ["hi", "world", "code", "javascript"];
for (let i = 0; i < words.length; i++) {
  if (words[i].length <= 4) continue;
  console.log(words[i]);
}`,
    hints: ["Skip words with length <= 4"]
  },

  // 4️⃣ Break
  {
    id: 15,
    category: "Break",
    title: "Stop printing when you hit a negative number",
    description: "Break on negative",
    initialCode: `const nums = [5, 10, 15, -5, 20];
for (let i = 0; i < nums.length; i++) {
  if () break;
  console.log(nums[i]);
}`,
    solution: `const nums = [5, 10, 15, -5, 20];
for (let i = 0; i < nums.length; i++) {
  if (nums[i] < 0) break;
  console.log(nums[i]);
}`,
    hints: ["Check if nums[i] < 0"]
  },
  {
    id: 16,
    category: "Break",
    title: "Stop when a password matches 'admin123'",
    description: "Break on match",
    initialCode: `const passwords = ["guest", "root", "admin123", "super"];
for (let i = 0; i < passwords.length; i++) {
  console.log("Checking:", passwords[i]);
  if () {
    console.log("Access granted!");
    break;
  }
}`,
    solution: `const passwords = ["guest", "root", "admin123", "super"];
for (let i = 0; i < passwords.length; i++) {
  console.log("Checking:", passwords[i]);
  if (passwords[i] === "admin123") {
    console.log("Access granted!");
    break;
  }
}`,
    hints: ["Check if passwords[i] === 'admin123'"]
  },
  {
    id: 17,
    category: "Break",
    title: "Stop adding numbers when total > 50",
    description: "Break when sum exceeds 50",
    initialCode: `let total = 0;
for (let i = 1; i <= 20; i++) {
  total += i;
  if () break;
}
console.log(total);`,
    solution: `let total = 0;
for (let i = 1; i <= 20; i++) {
  total += i;
  if (total > 50) break;
}
console.log(total);`,
    hints: ["Check if total > 50"]
  },
  {
    id: 18,
    category: "Break",
    title: "Stop scanning when 'virus' found",
    description: "Break when virus detected",
    initialCode: `const files = ["doc.txt", "image.jpg", "virus.dll", "backup.zip"];
for (let i = 0; i < files.length; i++) {
  console.log("Scanning:", files[i]);
  if (files[i].includes()) {
    console.log("Virus found!");
    break;
  }
}`,
    solution: `const files = ["doc.txt", "image.jpg", "virus.dll", "backup.zip"];
for (let i = 0; i < files.length; i++) {
  console.log("Scanning:", files[i]);
  if (files[i].includes("virus")) {
    console.log("Virus found!");
    break;
  }
}`,
    hints: ["Check if files[i] includes 'virus'"]
  },
  {
    id: 19,
    category: "Break",
    title: "Stop checking ages once you find someone under 18",
    description: "Break on minor found",
    initialCode: `const ages = [25, 30, 28, 16, 32];
for (let i = 0; i < ages.length; i++) {
  if () {
    console.log("Minor found — stopping!");
    break;
  }
  console.log(ages[i]);
}`,
    solution: `const ages = [25, 30, 28, 16, 32];
for (let i = 0; i < ages.length; i++) {
  if (ages[i] < 18) {
    console.log("Minor found — stopping!");
    break;
  }
  console.log(ages[i]);
}`,
    hints: ["Check if ages[i] < 18"]
  },

  // 5️⃣ Map
  {
    id: 20,
    category: "Map",
    title: "Add 13% tax to each item price",
    description: "Calculate price with 13% tax added",
    initialCode: `const prices = [100, 200, 300];
const final = prices.map(function(p) {
  return 
});
console.log(final);`,
    solution: `const prices = [100, 200, 300];
const final = prices.map(function(p) {
  return p * 1.13;
});
console.log(final);`,
    hints: ["Multiply price by 1.13 to add 13% tax", "Formula: price * 1.13"]
  },
  {
    id: 21,
    category: "Map",
    title: "Convert each name to uppercase",
    description: "Uppercase all names",
    initialCode: `function toUpperCase(name) {
  return 
}

const names = ["alex", "jordan", "mia"];
const caps = names.map(toUpperCase);
console.log(caps);`,
    solution: `function toUpperCase(name) {
  return name.toUpperCase();
}

const names = ["alex", "jordan", "mia"];
const caps = names.map(toUpperCase);
console.log(caps);`,
    hints: ["Use the toUpperCase() method on name"]
  },
  {
    id: 22,
    category: "Map",
    title: "Get first letters of each fruit",
    description: "Extract first character",
    initialCode: `function getFirstLetter(fruit) {
  return 
}

const fruits = ["Apple", "Banana", "Mango"];
const initials = fruits.map(getFirstLetter);
console.log(initials);`,
    solution: `function getFirstLetter(fruit) {
  return fruit[0];
}

const fruits = ["Apple", "Banana", "Mango"];
const initials = fruits.map(getFirstLetter);
console.log(initials);`,
    hints: ["Access first character with [0]"]
  },
  {
    id: 23,
    category: "Map",
    title: "Create array of boolean values — true if score ≥50",
    description: "Map to pass/fail booleans",
    initialCode: `function isPassing(score) {
  return 
}

const scores = [75, 40, 90, 25];
const pass = scores.map(isPassing);
console.log(pass);`,
    solution: `function isPassing(score) {
  return score >= 50;
}

const scores = [75, 40, 90, 25];
const pass = scores.map(isPassing);
console.log(pass);`,
    hints: ["Return score >= 50"]
  },
  {
    id: 24,
    category: "Map",
    title: "Convert array of Celsius to Fahrenheit",
    description: "Convert temperature units",
    initialCode: `function toFahrenheit(temp) {
  return 
}

const c = [0, 10, 25];
const f = c.map(toFahrenheit);
console.log(f);`,
    solution: `function toFahrenheit(temp) {
  return temp * 9/5 + 32;
}

const c = [0, 10, 25];
const f = c.map(toFahrenheit);
console.log(f);`,
    hints: ["Formula: (C × 9/5) + 32"]
  },

  // 6️⃣ Filter
  {
    id: 25,
    category: "Filter",
    title: "Get only numbers above 30",
    description: "Filter high numbers",
    initialCode: `function isAbove30(num) {
  return 
}

const nums = [10, 40, 25, 50];
const high = nums.filter(isAbove30);
console.log(high);`,
    solution: `function isAbove30(num) {
  return num > 30;
}

const nums = [10, 40, 25, 50];
const high = nums.filter(isAbove30);
console.log(high);`,
    hints: ["Return num > 30"]
  },
  {
    id: 26,
    category: "Filter",
    title: "Get words starting with 'A'",
    description: "Filter by first letter",
    initialCode: `function startsWithA(word) {
  return 
}

const words = ["Apple", "Ball", "Air", "Zoo"];
const result = words.filter(startsWithA);
console.log(result);`,
    solution: `function startsWithA(word) {
  return word.startsWith("A");
}

const words = ["Apple", "Ball", "Air", "Zoo"];
const result = words.filter(startsWithA);
console.log(result);`,
    hints: ["Use startsWith('A')"]
  },
  {
    id: 27,
    category: "Filter",
    title: "Get strings with length > 3",
    description: "Filter by length",
    initialCode: `function isLongerThan3(str) {
  return 
}

const data = ["Hi", "Code", "JS", "React"];
const long = data.filter(isLongerThan3);
console.log(long);`,
    solution: `function isLongerThan3(str) {
  return str.length > 3;
}

const data = ["Hi", "Code", "JS", "React"];
const long = data.filter(isLongerThan3);
console.log(long);`,
    hints: ["Check str.length > 3"]
  },
  {
    id: 28,
    category: "Filter",
    title: "Get even numbers using filter",
    description: "Filter even numbers",
    initialCode: `function isEven(num) {
  return 
}

const arr = [1, 2, 3, 4, 5, 6];
const even = arr.filter(isEven);
console.log(even);`,
    solution: `function isEven(num) {
  return num % 2 === 0;
}

const arr = [1, 2, 3, 4, 5, 6];
const even = arr.filter(isEven);
console.log(even);`,
    hints: ["Check num % 2 === 0"]
  },

  // 7️⃣ Objects
  {
    id: 29,
    category: "Objects",
    title: "Create object for car with brand, model, year",
    description: "Create a car object",
    initialCode: `const car = {
  brand: ,
  model: ,
  year: 
};`,
    solution: `const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2023
};`,
    hints: ["Fill in with any car brand, model, and year"]
  },
  {
    id: 30,
    category: "Objects",
    title: "Print brand and year",
    description: "Access object properties",
    initialCode: `const car = { brand: "Toyota", model: "Camry", year: 2023 };
console.log(car.);
console.log(car.);
`,
    solution: `const car = { brand: "Toyota", model: "Camry", year: 2023 };
console.log(car.brand);
console.log(car.year);`,
    hints: ["Use dot notation to access properties"]
  },
  {
    id: 31,
    category: "Objects",
    title: "Add a property color = 'red'",
    description: "Add new property to object",
    initialCode: `const car = { brand: "Toyota", model: "Camry", year: 2023 };
car. = "red";`,
    solution: `const car = { brand: "Toyota", model: "Camry", year: 2023 };
car.color = "red";`,
    hints: ["Use car.color = 'red'"]
  },
  {
    id: 32,
    category: "Objects",
    title: "Update car year to 2025",
    description: "Modify object property",
    initialCode: `const car = { brand: "Toyota", model: "Camry", year: 2023 };
car.year = ;`,
    solution: `const car = { brand: "Toyota", model: "Camry", year: 2023 };
car.year = 2025;`,
    hints: ["Set car.year to 2025"]
  },
  {
    id: 33,
    category: "Objects",
    title: "Delete property color",
    description: "Remove object property",
    initialCode: `const car = { brand: "Toyota", model: "Camry", year: 2023, color: "red" };
delete car.;`,
    solution: `const car = { brand: "Toyota", model: "Camry", year: 2023, color: "red" };
delete car.color;`,
    hints: ["Use delete car.color"]
  },

  // 8️⃣ Array of Objects + For Loop
  {
    id: 34,
    category: "Array of Objects",
    title: "Create array of 3 books from separate variables",
    description: "Combine book objects into an array",
    initialCode: `const book1 = { title: "Book A", author: "Sam", pages: 200 };
const book2 = { title: "Book B", author: "Riya", pages: 150 };
const book3 = { title: "Book C", author: "Leo", pages: 300 };

const books = [];
console.log(books);`,
    solution: `const book1 = { title: "Book A", author: "Sam", pages: 200 };
const book2 = { title: "Book B", author: "Riya", pages: 150 };
const book3 = { title: "Book C", author: "Leo", pages: 300 };

const books = [book1, book2, book3];
console.log(books);`,
    hints: ["Put book1, book2, and book3 inside the array brackets", "Separate them with commas"]
  },
  {
    id: 35,
    category: "Array of Objects",
    title: "Print each book's title",
    description: "Loop through books and print titles",
    initialCode: `const books = [
  { title: "Book A", author: "Sam", pages: 200 },
  { title: "Book B", author: "Riya", pages: 150 },
  { title: "Book C", author: "Leo", pages: 300 }
];
for (let i = 0; i < books.length; i++) {
  console.log(books[i].);
}`,
    solution: `const books = [
  { title: "Book A", author: "Sam", pages: 200 },
  { title: "Book B", author: "Riya", pages: 150 },
  { title: "Book C", author: "Leo", pages: 300 }
];
for (let i = 0; i < books.length; i++) {
  console.log(books[i].title);
}`,
    hints: ["Access the title property"]
  },
  {
    id: 36,
    category: "Array of Objects",
    title: "Print titles of books with pages > 200",
    description: "Filter and print book titles",
    initialCode: `const books = [
  { title: "Book A", author: "Sam", pages: 200 },
  { title: "Book B", author: "Riya", pages: 150 },
  { title: "Book C", author: "Leo", pages: 300 }
];
for (let i = 0; i < books.length; i++) {
  
}`,
    solution: `const books = [
  { title: "Book A", author: "Sam", pages: 200 },
  { title: "Book B", author: "Riya", pages: 150 },
  { title: "Book C", author: "Leo", pages: 300 }
];
for (let i = 0; i < books.length; i++) {
  if (books[i].pages > 200) {
    console.log(books[i].title);
  }
}`,
    hints: ["Use an if statement to check if pages > 200", "Access pages with books[i].pages", "Print the title with console.log(books[i].title)"]
  },
  {
    id: 37,
    category: "Array of Objects",
    title: "Use map to get array of authors",
    description: "Extract authors using map",
    initialCode: `function getAuthor(book) {
  return 
}

const books = [
  { title: "Book A", author: "Sam", pages: 200 },
  { title: "Book B", author: "Riya", pages: 150 },
  { title: "Book C", author: "Leo", pages: 300 }
];
const authors = books.map(getAuthor);
console.log(authors);`,
    solution: `function getAuthor(book) {
  return book.author;
}

const books = [
  { title: "Book A", author: "Sam", pages: 200 },
  { title: "Book B", author: "Riya", pages: 150 },
  { title: "Book C", author: "Leo", pages: 300 }
];
const authors = books.map(getAuthor);
console.log(authors);`,
    hints: ["Return book.author"]
  },
  {
    id: 38,
    category: "Array of Objects",
    title: "Use filter to get short books (<250 pages)",
    description: "Filter books by page count",
    initialCode: `function isShortBook(book) {
  return 
}

const books = [
  { title: "Book A", author: "Sam", pages: 200 },
  { title: "Book B", author: "Riya", pages: 150 },
  { title: "Book C", author: "Leo", pages: 300 }
];
const shortBooks = books.filter(isShortBook);
console.log(shortBooks);`,
    solution: `function isShortBook(book) {
  return book.pages < 250;
}

const books = [
  { title: "Book A", author: "Sam", pages: 200 },
  { title: "Book B", author: "Riya", pages: 150 },
  { title: "Book C", author: "Leo", pages: 300 }
];
const shortBooks = books.filter(isShortBook);
console.log(shortBooks);`,
    hints: ["Check book.pages < 250"]
  }
];

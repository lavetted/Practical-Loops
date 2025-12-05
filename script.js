// Part 1: Fizz Buzz

for (let i = 1; i <= 100; i++) {
  if (i % 3 == 0 && i % 5 == 0) {
    console.log("fizz Buzz");
  } else if (i % 3 == 0) {
    console.log("fizz");
  } else if (i % 5 == 0) {
    console.log("buzz");
  } else {
    console.log(i);
  }
}

// Part 3: Feeling Loopy

let str = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26`;
let rows = str.split("\n");
let csv = rows.map((row) => row.split(","));

console.log(csv);
console.log(str);

// OR you do it this way

//  Starting CSV code
let str = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26`;

// Variables - we using the empty string so that we can concatenate
let cell1 = "";
let cell2 = "";
let cell3 = "";
let cell4 = "";

let commas = 0;

for (let i = 0; i < str.length; i++) {
  let current = str[i];

  if (current == ",") {
    commas++;
  } else if (current == "\n") {
    console.log(cell1, cell2, cell3, cell4);
    cell1 = "";
    cell2 = "";
    cell3 = "";
    cell4 = "";

    commas = 0;
  } else {
    if (commas == 0) {
      cell1 += current;
    } else if (commas == 1) {
      cell2 += current;
    } else if (commas == 3) {
      cell3 += current;
    } else {
      cell4 += current;
    }
  }

  if (i + 1 == str.length) {
    console.log(cell1, cell2, cell3, cell4);
  }
}

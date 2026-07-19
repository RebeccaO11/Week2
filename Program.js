// Module 2 - JavaScript Program
// JavaScript Variable Demo
// ROmdahl

// 1. Asking the user for thier first name, storing it in Fname
let Fname = prompt("What is your first name: ");

// Displaying a welcome message with user's name embedded
alert("Welcome, " + Fname + "!");

// 2. Create the constant piValue to store the value of Pi to 7 significant digits (3.1415926).
const piValue = 3.1415926;

// 3. Ask user for their favorite number, store it in myFavNum
let myFavNum = prompt("What is your favorite number: ");
myFavNum = Number(myFavNum);

// 4. Calculate area of a circle using the user's favorite number as the radius
// formula: A = πr2
let myArea = piValue * (myFavNum * myFavNum);

// 5. Return the ressult in a new variable myArea
alert("The area of a circle with radius " + myFavNum + " is: " + myArea);

// Logging everything to the console
console.log("User Name: ", Fname);
console.log("Favorite Number: ", myFavNum);
console.log("Pi Value: ", piValue);
console.log("Calculated Area: ", myArea);

// Display the contents of each variable to the webpage in a message 
document.write("<h2>~JavaScript Variable Demo Results~</h2>");
document.write("<p>Hello " + Fname + ", your favorite number is: " + myFavNum + "</p >");
document.write("<p>The value of Pi is: " + piValue + "</p>");
document.write("<p>If " + myFavNum + " was the radius of a circle, the area would be: " + myArea + "</p>");
document.write("<p>Thank you for sharing your name and favorite number with me!</p>");
//Type Conversion
//Simply means converting one data type to another. 

//STRING TO NUMBER
//NUMBER TO STRING

//Typeof
//shows the data type
const age = 90
console.log(typeof age);
const person = "Adedapo"
console.log(typeof person);
const myString = "90"
console.log(typeof myString);


//STRING TO NUMBER
//uses the number constructor or parseInt
//number constructor number()
const convertedString = Number(myString)
console.log(typeof convertedString);
//parseInt
const firstNum = prompt("Enter a number")
const secondNum = prompt("Enter second number")
const total = parseInt(firstNum) + parseInt(secondNum)
console.log(total);
console.log(typeof total);

//NUMBER TO STRING
//uses the string constructor string() 
const num = 70
console.log(typeof number);// number
const convertedNumber = String(number)
console.log(convertedNumber); 
console.log(typeof convertedNumber); 

//Type of coercion
//means the automatic conversion of a value from one data type to another. 
const a = "6"
const b = "2"

console.log(a + b); 
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a ** b);
console.log(a % b);



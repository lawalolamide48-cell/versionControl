//Boolean values are used to hold values such as true or false. 
//Boolean values are also used to make true or falce decisions
//They are commonly used in conditional statements
//COMPARISON OPERATORS
//are symbols used to compare two values and return a boolean result ( either true or false).
//>,<,==,===,>=,<=
//Logical Operators such as 
//AND written as &&, OR written as ||, NOT written as !

// > greater than
console.log(6.5 > 7); //false
console.log(7 > 5); //true

// < less than
console.log(7 < 4); //false
console.log(4 < 7); //true

// loose equality sign ==
console.log(5 == "5"); //true
console.log(5 == "word"); //false

// strict equality sign ===
console.log(5 === "5"); //false
console.log(5 === 5); //true
console.log("word" === "true"); //false

//<= less than or equal to
console.log(5 <= 6); //true
console.log(5 + 3 <= "9"); //true

//>= greater than or equal to
console.log(5 >= 4); //true
console.log(5 + 3 >= "9"); //true


//LOGICAL OPERATORS
//Logical AND written as &&
//if both conditions are true, the result will be true, if one or both conditions are false, the result will be false
console.log(5 > 6 && 7 > 8); //false
console.log(11 == 11 && 3 >= 2); //true
console.log(false && false); //false
console.log(true && false); //false
console.log(true && true); //true
console.log("hello" === "hellO" && 5 > 3); //true

//Logical OR written as ||
//if one or both conditions are true, the result will be true, if both conditions are false, the result will be false
console.log(false || false); //false
console.log(true || false); //true
console.log("hello" === "goodbye" || 3 < 5); //true


//Logical NOT written as 
//if the condition is true, the result will be false, if the condition is false, the result will be true
console.log(!true); //false
console.log("hello" !== "hello"); //false
console.log(!false); //true

//Truthy and Falsy values
//Truthy values are values that are considered true when evaluated in a boolean context.
console.log(Boolean("hello")); //true

//Falsy values are values that are considered false when evaluated in a boolean context.
console.log(Boolean("0")); //true
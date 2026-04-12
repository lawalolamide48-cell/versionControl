//Functions
//Function is a reusable blocks of code used to perform a specific task.
//FUNCTIONS are used to run snippets of code 
//Functiond are like containers that hold blocks of code that we can call on at all times.
//It is declared by the function variable.
//For a function to work, it needs to be invoked
//TYPES OF FUNCTIONS
//Function declaration
//Functiom expression
//Arrow Function

//Function declaration
//function functionName() { code to be executed}
function greeting() {
    console.log("Hello class, welcome to JS Function");
    return;
}
//calling
greeting()

//Parameters and Arguments
//Parameters are variable that are passed into a function when it is declared
//Arguments are values passed into a function when it is called


//A function with parameters
function addNumbers (a,b){
   return a+b;
}
console.log(addNumbers(12,20));

//A function can take a default parameter
function specialGreeting( name = "User"){
    console.log(`${name}, Welcome to Javascript function class`);
    return;
}
specialGreeting()
specialGreeting("Charles")

//write a function that sends a message to the console 

function sendMessage(name) {
  console.log(`Hello ${name}, kindly check your mail`);
}
sendMessage("Olamide");


//Function Expression
//const myFunction = function (){
//   //code to be executed
//}

//write a function that checks of a number is possitive, negative or zero
const checkNumber = function (num){
if (num > 0) {
    console.log(`${num} is s possitive number`);
    return;
} else if ( num < 0){
    console.log(`${num} is a negative number`);
} else {
    console.log(`${num} : is zero`);
}

return num;
}
checkNumber(-50)
checkNumber(50)
checkNumber(0)

//write a function expression that converts a number in KM to Meter

const convertKmToMeter = function(km) {
  return `${km} km = ${km * 1000} meters`;
};

console.log(convertKmToMeter(60))

//write a function expression that calculates the product of three numbers

const productOfThreeNumbers = function(d,e,f) {
  return `The product is ${d * e * f}`;
};

console.log(productOfThreeNumbers(26,19,20));


//Arrow Function
//const arrowFunction = ()=>{}

//build a simple ATM
let usersPin = 1234
let Savings = 40000
//write a function that checks the entered pin
//write an arrow function that deposits an amount into user savings account
//write a function that does withdrawals
//write a function that checks balance
//write a function that checks the number of attempts on the pin
//max attempt is 3, else block card.



let userPin = 1234;
let pinAttempts = 0;
const maxAttempts = 3;

function checkPin(enteredPin) {
  if (pinAttempts >= maxAttempts) {
    console.log("Card blocked! Too many wrong attempts.");
    return false;
  }

  if (enteredPin == userPin) {
    pinAttempts = 0; 
    console.log("PIN correct. Welcome!");
    return true;
  } else {
    pinAttempts++;
    console.log(`Incorrect PIN! Attempt ${pinAttempts} of ${maxAttempts}`);
    if (pinAttempts >= maxAttempts) console.log("Card blocked!");
    return false;
  }
}
checkPin(1234);
checkPin(1111);

2.
let savings = 40000;

const deposit = (amount)=>{
   savings += amount;
    return`Deposited ${amount} is successful and your current balance is ${savings}`
}


3.
function withdraw(amount) {
  if (amount <= 5000) {
    console.log("Withdrawal amount must be greater than zero.");
    return;
  }
  if (amount > savings) {
    console.log("Insufficient funds");
  } else {
    savings = amount;
    console.log(`Withdrew ${amount}. Remaining balance: ${savings}`);
  }
}

withdraw(10000);

4.
function checkBalance() {
  console.log(`Your current balance is: ${savings}`);
}
checkBalance();

function checkAttempts() {
  console.log(`PIN attempts used: ${pinAttempts} of ${maxAttempts}`);
}

// Example usage:
checkAttempts();










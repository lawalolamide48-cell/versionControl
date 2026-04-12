//Number Data Type
//Numbers as well numbers such as 1,2,3,4,5,200,5000,50000000,0.12,1/2

let age= "30"
console.log(typeof age);


//MATH OPERATORS +, -, *, /, %, **
//1 Addition +
const x = 50
const y = 10
console.log(x + y);

//2 Subtraction -
console.log(x - y);

//3 Multiplication *
console.log(x * y);

//4 Division /
console.log(x / y);

//5 Modulus %
//returns the remainder of a division 
console.log(x % y);

//6 Exponentiation **
console.log(x ** y);


//Number Methods
//1 toFixed()
//this basically rounds up number
const num = 267.547
console.log(num.toFixed(4));  

//2 toPrecision()
//this method formats a number to a specified total length
const num2 = 267.547
console.log(num2.toPrecision(3));  

//3 valueOf()
//this method returns the primitive value of a number
const num3 = new Number(267.547);
console.log(num3.valueOf());

//ORDER OF OPERATION - PEMDAS, BODMAS
const z = 20
const a = 15

const orderOfoperation = x + y - z * a
console.log(orderOfoperation);

//Increment ++, Decrement --
let likes = 0
likes++ //take prev value and add 1
likes++
likes += 30 //take prev value and add 30
likes-- //take prev value and subtract 1
likes -= 20 //take prev value and subtract 20
console.log(likes);

//Bruce Wayne, accountNumber = 3567825423, deposit = 25000000
//day1 withdraws 12000
//day2 withdraws 5000
//day3 withdraws 32000
//day4 withdraws 3200
//day5 withdraws 9000
//day6 withdraws 7800
//day7 withdraws 19000

//1. What is Bruce Wayne's account balance on day 8?
//2. format variables into a bank statement "Mr. Bruce Wayne with account number 3567825423 has a balance of 24900000"
//3. he decides to make a deposit of 150000 on day 9, what is his balance after making the deposit.



let name = "Bruce Wayne";
let accountNumber = 3567825423;
let balance = 25000000;

// withdrawals
let day1 = 12000;
let day2 = 5000;
let day3 = 32000;
let day4 = 3200;
let day5 = 9000;
let day6 = 7800;
let day7 = 19000;

balance -= (day1 + day2 + day3 + day4 + day5 + day6 + day7);

console.log("Day 8 Balance:", balance);

console.log(`Mr. ${name} with account number ${accountNumber} has a balance of ${balance}`);

// day 9 deposit
balance += 150000;

console.log("Balance after Day 9 deposit:", balance);


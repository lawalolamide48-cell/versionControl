//LOOPS also called iteration or recursion
//a loop is a set of instructions that repeats until a terminating condition is true

//FOR LOOP, WHILE LOOP, DO WHILE LOOP


//For loop
//Executes a block of code a fixer number of times
// for (initializer; condition; increment) break and continue { line of code}

// for (let index = 0; index < array.length; index++){
// const element = array[index];
//}

for (let index = 0; index <5; index++){
    console.log("in the loop");

}

for (let i = 0; i <=5; i++){
    if (i === 3) {
        break;
    }
    console.log(i);
}
//break statement used to terminate a loop
for (let i=0; i <= 5; i++){
    if (i === 3) {
        continue;
    }
    console.log(i);
}
//continue statement used to skip a loop

//write a loop that returns the sum of natural numbers between 0 and 100

let sum = 0;

for (let i = 0; i <= 100; i++) {
  sum += i;
}

console.log(sum);

let myGuys = ["Tinuke", "Peter", "Seyi", "Paula", "Temiloluwa", "Olamide"]
//write a loop that returns the names of my guys
for (let index = 0; index < myGuys.length; index++) {
    console.log(myGuys[index]);
}

//write a loop that returns Paula from myGuys here

for (let index = 0; index < myGuys.length; index++) {
    if (myGuys[index] === "Paula") {
        console.log(myGuys[index]);
    }else{
        continue;
    }
}

//loop over myGuys and if any of my guys names contain letter 'o' log it to the console

for (let index = 0; index < myGuys.length; index++) {
    if (myGuys[index].toLowerCase().includes('o')) {
        console.log(myGuys[index], "- contains 'o'");
    }
}

//WHILE LOOP
//Repeats as long as condition remains true
//While (initializer; condition; increment)
//while (condition) {
//  //block of code

//  //increment
//}
let y = 0
while (y <= 5) {
    console.log("while loop");
    if (y === 3) {
    break;  }

    y++;
}

let num = 2
while (num <= 6) {
    console.log(`current value of num is ${num}`);

    num ++;
}

//DO WHILE LOOP
//Perform action at least once whether the condition is true 
// do {
//  //block code

//  //increment
//} while (condition);

let x= 5;
do {
    console.log(`value of x = ${x}`);


    x++;
} while (x <= 2);
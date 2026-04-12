//Control Flow
//Refers to the order in which individual statements or functions are executed 

//Conditional Statements
//is used to perform different actions based on different conditions
//if statement
//IF ELSE Statement
//ELSE IF STATEMENT
//SWITCH Statement



//IF STATEMENT
//it is used to make decisions on condtions. if the condition evaluates to true, the block of code is executed otherwise it is skipped. It allows us to conditionally execute code. Basically, it means If this is correct, do this and if this is not correct, do nothing.
//If (condition){code to be executed if condition is true}
if (5 > 2){
 console.log("5 is greater than 2");
}
if (true){
    console.log("This is true");
}
if (false){
    console.log("This is false");
}

const myBalance = 300000
const withdrawal = 100000
//if balance is greater than withdrawal, log to the console "you can withdraw withdrawal amount form your account"
//If balance is greater than or equal to withdrawal amount, log transaction successful
//If balance is less than withdrawal amount,log to the console "insufficient balance"

if (myBalance > withdrawal){
    console.log(`You can withdraw ${withdrawal} from your account`);
}
if (myBalance >= withdrawal){
    console.log("Transaction successful");
}
if (myBalance < withdrawal){
    console.log("Insufficient balance");
}

//write an if statement to show if a person aged 19 is eligible to vote (18+)

let age = 19
if (age >= 18){
    console.log("You are eligible to vote");
}

//write an if statement to check if password "westside" has eight or more characters

let password = "westside"
if (password.length >= 8){
    console.log("Password is valid");
}

//write an if statement to check if todays temperature 30 degrees is greater than a normal day's temperature of 25 degrees

let todaysTemperature = 30
let normalTemperature = 25
if (todaysTemperature > normalTemperature){
    console.log("Today's temperature is greater than a normal day's temperature");
}

//IF ELSE STATEMENT
//This simply means a this or that situation. if this is true, do this, if that is true do that. If this is false do nothing, if that is true, do that.
//if (condition){perform first action} else {perform second action}

//write an if else statement to tell a candidate if he/she is eligible to vote or not. Take candidate age to be 27 and eligibility to be 18+

age = 27
if (age >= 18){
    console.log("You are eligible to vote");
} else {
    console.log("You are ineligible to vote");
}

//write an if else statement to check if a number is even or odd. 
let number = 8
if (number % 2 === 0){
    console.log("The number is even");
} else {
    console.log("The number is odd");
}


//ELSE IF STATEMENT
//if condition1 is true, perform action1, if condition2 is true, perform action2, if both conditions are not true, perform action3
//if (condition1){action1} else if (condition2){action2} else {action3}

//write an else if statement to check if a number is positive or negative
//number > 0, number < 0, 0
number = 20
if (number > 0){
    console.log(`${number} is a positive number`);
    } else if (number < 0){
        console.log(`${number} is a negative number`);
        } 
        else {
            console.log(`${number} is zero`);
        }

        //write a conditional statement to tell if an individual is underaged, a teenager, an adult or aged
        //underaged 0-12, teenager 13-19, adult 19-40, aged 40+.
        
        let individualAge = -1
        if (individualAge >= 0 && individualAge <= 12){
            console.log(`${individualAge} is underaged`);
        }
        else if (individualAge >= 13 && individualAge <= 19){
            console.log(`${individualAge} is a teenager`);
        }
        else if (individualAge >= 20 && individualAge <= 40){
            console.log(`${individualAge} is an adult`);
        }
        else {
            console.log(`${individualAge} is aged`);
        }

        //SWITCH STATEMENT
        //It is used to perform different actions based on different conditions. 
        //switch(){ case value1: action1; break; case value2: action2; break;}

        //Input a student's grade and return a message based on the grade. 
        //A = Excellent, B = Good, C = Average, D = Below Average, E = Poor, F = Fail

        let grade = "A"

switch (grade){
    case "A":
        console.log("Excellent");
    break;
    case "B":
        console.log("Good");
    break;
    case "C":
        console.log("Average");
    break;
    case "D":
        console.log("Below Average");
    break;
    case "E":
        console.log("Poor");
    break;
    case "F":
        console.log("Fail");
    break;
    default:
        console.log("Invalid grade");
    break;
}

let myATMPin= 5678;
let enteredPin = 5678;
let myBalance = 8000;
let transactionAmount = 5000;

if (myATMPin === enteredPin) {
    console.log("perform transaction");
}else{
    console.log("Incorrect pin");
}

    //condition ? first action : second action

    myATMPin === enteredPin ? console.log("perform transaction") : console.log("incorrect pin");

    //write a ternary 0operator to withdraw transactionAmount from myBalance
myBalance >= transactionAmount ? myBalance -= transactionAmount : console.log("insufficient funds");
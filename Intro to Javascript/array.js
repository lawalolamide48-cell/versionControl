//Arrays
//An array is a complex datatype and are denoted by square brackets []
//it can hold multiple values
//it usually contains similar data types
//An array can hold strings, numbers, boolean, objects, and even other arrays
//[value1, value2, value3, ..........]

const person = ["Ajibade", "Olamide", "Kamal", "Tosin", "Jay"] //array of strings
console.log(person);
const anotherExample = ["Samuel", "Sunday", 20, 40, 60, true, false, person, ["Timi", "Al-ameen"], null, undefined] 
console.log(anotherExample);

//ARRAY PROPERTIES
//1 Length
//checks the total number of elements in an array
console.log(anotherExample.length);

//GETTING ELEMENTS IN AN ARRAY
//By position
//arrayName[position of element in number]
console.log(person[1]); 
//You can also change an element in an array
person[1] = "Gafar"
console.log(person);

//ARRAY METHODS
//1. ADDING AND REMOVING ELEMENTS FROM AN ARRAY
//The methods are
//pop
//push
//shift
//unshift

//Adding new elements
//Push Method
//adds a new element to the end of an array
const carBrands = ["Porshe", " chevrolet", "Toyota", "Lexus", "Benz", "Honda", "Brabus", "McLaren"]
console.log(carBrands);
carBrands.push("BMW")
console.log(carBrands);
carBrands.push(["Space wagon", "Dodge", "Lamborghini", "Ferrari"])
console.log(carBrands);

//unshift method
//adds a new element to an array from the front
const movieStars = ["Jackie Chan", "Bruce Lee", "Jason Statham", "Funke Akindele"]
movieStars.unshift(["Jet Li", "Femi Adebayo", "Odunlade Adekola", "Tonto Dikeh"])
console.log(movieStars)

//REMOVING ELEMENTS
//SHIFT METHOD
//Removes an element from an array but from the front
movieStars.shift()
console.log(movieStars);

//POP Method
//Removes an element from an array but from the end
movieStars.pop()
console.log(movieStars);


//HOW TO CONVERT AN ARRAY TO A STRING
//There are two methods
//1. toString()
//2. join()

//toString -- authomatically converts elements in an array to a string and separates them by a comma
console.log(movieStars.toString());
//join() -- converts elements in an array to a string and joins them using a provided separator, and if seperator is omitted, it joins using a comma authomatically
console.log(movieStars.join("  ")); 


//ARRAY CONCAT
const daysOfTheWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const months = ["January", "February", "March", "April"]

const daysAndMonths = daysOfTheWeek.concat(months,["May", "June"])
console.log(daysAndMonths);
//note: you can concat more than one array

//Includes
//Checks if an element is in an array returns true or false
console.log(daysAndMonths.includes("Sunday"));
console.log(daysAndMonths.includes("December"));

//SORT, REVERSE
//sort arranges elements alphabetically in an array
const carBrand = ["Toyota", "Benz", "BMW", "Tesla", "Volkswagen", "Audi", "Ferrari", "audi", "Acura"]
console.log(carBrand);
console.log(carBrand.sort());

//Reverse
//Reverse the order of arrangement in an array (it is not the opposite of sort)
console.log(carBrand.reverse());

//How to extract portions of an array
//SLICE,SPLIT


//SLICE ( start, end, (not included))
const friends = ["Ola", "Timi", "John", "Jane"]
console.log(friends.slice(0,3));

//SPLIT
//it divides an element of a string amd returns it as an array
let text = "Hello class, JS is fun"
console.log(text.split());
console.log(text.split(" "));

let text2 = "gwagwalada"
console.log(text2.split("a"));


//HIGHER ORDER ARRAY METHODS/CALLBACK FUNCTION/ITERATORS
//FOR OF METHOD
//it allows us to iterate over elements in array and returns them individually
const fruits = ["Orange", "Mangoe", "Pear", "Grape","Banana"]

for (const fruit of fruits) {
console.log(fruit);
}

//FOREACH METHOD
//It executes a function for each elements in an array
const customer = ["Tinuke", "Olamide", "Aramide", "Seyi", "Peter"]
//array.forEach(element => {
    //  //block code
    // });
    
    customer.forEach((customer,index) => {
        console.log(customer, index);
    });

    //MAP METHOD
    //It creates a new array with transformed Element
    const nums = [4,5,6,7]
    const transformedNums = nums.map((num)=>{
    return num* 2
})
console.log(transformedNums);

//Find method
//It returns the first matching element in an array
const specialNum = nums.find((num)=>{
    return num > 4
})
console.log(specialNum);

//Filter method
//It returns all the elements that fit a search condition in an array
const allSpecialNums = nums.filter((num)=>{
    return num > 4
})
console.log(allSpecialNums);


let myBalance = 80000
const transactions = [4000,5000,-4000,-12900,1500]
//Generate a simple bank statement of every debit and credit alert


const bankStatement = transactions.map(amount => {
    myBalance += amount; 
    return amount > 0
        ? `Credit Alert: +${amount} | New Balance: ${myBalance}`
        : `Debit Alert: ${amount} | New Balance: ${myBalance}`;
});
 bankStatement.forEach(statement =>console.log(statement));
 console.log(bankStatement);

 //separate all debit transaction and all credit transaction 
 const creditTransaction = transactions.filter((transaction) => transaction > 0)
  console.log(creditTransaction);


const debitTransaction = transactions.filter((transaction) => transaction < 0)
    console.log(debitTransaction);


const maxTransaction = 50000
//find if there is any transaction close to maxTransaction

const closeToMax = transactions.filter(transaction => transaction >= maxTransaction - 10000);
console.log(closeToMax);

//EVERY
//it checks if all elements in an array satisfy a condition and returns either true or false
const ages = [20,42,45,24,30]
//iterate over ages and return all adults
ages.every((age) => age >= 18)
console.log(ages);

//Some
//it checks if at least 1 element satisfies a condition and returns either true or false
const someChildren = ages.some((age) => age < 18)
console.log(someChildren)

const prices = [2000,5000,3000,1000]
//sort prices from highest to lowest
//sort prices from lowest to  highest





prices.sort((a, b) => b - a);
console.log("High to Low:", prices);

// Sort from lowest to highest
prices.sort((a, b) => a - b);
console.log("Low to High:", prices);




//Task
const users = [
  { id: 1, name: "Tem", age: 20, isActive: true, score: 85 },
  { id: 2, name: "Ada", age: 17, isActive: false, score: 60 },
  { id: 3, name: "John", age: 25, isActive: true, score: 90 },
  { id: 4, name: "Aisha", age: 22, isActive: false, score: 70 },
  { id: 5, name: "David", age: 19, isActive: true, score: 50 }
];

// 1. Loop Through Users
function printUserNames(users) {
  for (let index = 0; index < users.length; index++) {
    console.log(users[index].name);
  }
}
printUserNames(users);

// 2. Active Users
function getActiveUsers(users) {
  let active = [];
  for (let index = 0; index < users.length; index++) {
    if (users[index].isActive === true) {
      active.push(users[index]);
    }
  }
  return active;
}
console.log(getActiveUsers(users));

// 3. Adults Only (18+)
function getAdults(users) {
  let adults = [];
  for (let index = 0; index < users.length; index++) {
    if (users[index].age >= 18) {
      adults.push(users[index]);
    }
  }
  return adults;
}
console.log(getAdults(users));

// 4. High Scorers (>70)
function getHighScorers(users) {
  let high = [];
  for (let index = 0; index < users.length; index++) {
    if (users[index].score > 70) {
      high.push(users[index]);
    }
  }
  return high;
}
console.log(getHighScorers(users));

// 5. Average Score
function getAverageScore(users) {
  let total = 0;
  for (let index = 0; index < users.length; index++) {
    total += users[index].score;
  }
  return total / users.length;
}
console.log(getAverageScore(users));

// 6. Find a User by Name
function findUser(users, name) {
  for (let index = 0; index < users.length; index++) {
    if (users[index].name.toLowerCase() === name.toLowerCase()) {
      return users[index];
    }
  }
  return null;
}
console.log(findUser(users, "John"));

// 7. Custom Challenge: Count Active/Inactive
function countActiveInactive(users) {
  let activeCount = 0;
  let inactiveCount = 0;
  for (let index = 0; index < users.length; index++) {
    if (users[index].isActive) {
      activeCount++;
    } else {
      inactiveCount++;
    }
  }
  return { active: activeCount, inactive: inactiveCount };
}
console.log(countActiveInactive(users));

// Bonus: Highest Scoring User
function getHighestScorer(users) {
  let highest = users[0];
  for (let index = 1; index < users.length; index++) {
    if (users[index].score > highest.score) {
      highest = users[index];
    }
  }
  return highest;
}
console.log(getHighestScorer(users));

// Bonus: Lowest Scoring User
function getLowestScorer(users) {
  let lowest = users[0];
  for (let index = 1; index < users.length; index++) {
    if (users[index].score < lowest.score) {
      lowest = users[index];
    }
  }
  return lowest;
}
console.log(getLowestScorer(users));

// Bonus: Sort Users by Score (without .sort())
function sortUsersByScore(users) {
  let sorted = [...users]; // copy array
  for (let index = 0; index < sorted.length; index++) {
    for (let j = index + 1; j < sorted.length; j++) {
      if (sorted[j].score < sorted[index].score) {
        let temp = sorted[index];
        sorted[index] = sorted[j];
        sorted[j] = temp;
      }
    }
  }
  return sorted;
}
console.log(sortUsersByScore(users));



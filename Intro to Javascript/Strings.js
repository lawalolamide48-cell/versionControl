//String Datattype
//are text characters such as 
//Alphabets a-z, A-Z
//Spectial characters such as !@#$%^&*()_+
//And even blanck spaces
//They are denoted by single or double quotes "",'',``

let person = "Solomon"
let car = 'BMW'
let email = "solomon@example.com"

//STRINGS PROPERTIES AND METHODS
// are functions that can be performed on strings 
//1 Length
//check the number of characters in a string
console.log(person.length);
person = "     Solomon     "
console.log(person.length);
//2 String Concatination
//simply means joining two or more strings together
const firstName = "Solomon"
const lastName = "Olamide"
const fullName = firstName +   lastName
console.log(fullName);

//3 toUpperCase()
//it converts all the characters in a string to uppercase
console.log(fullName.toUpperCase());

//4 toLowerCase()
//it converts all the characters in a string to lowercase
const occupation = "FULLSTACK DEV"
console.log(occupation.toLowerCase());

//5 replace()
//this replaces a string with another string
console.log(occupation.replace("FULLSTACK DEV", "Fullstack Developer"));

//6 replaceAll()
//replaces every occurence of a character in a string with another character
console.log(fullName.replaceAll("e", "A"));

//7 Includes()
//checks if a character or characters exist in a string and returns true or false
console.log(occupation.includes("E")); //true
console.log(occupation.includes("e")); //false

//8 startsWith, endsWith
// checks if a strings begins or ends with a character and returns true or false
console.log(fullName.startsWith("P"));
console.log(fullName.endsWith("j"));
console.log(fullName.startsWith("e"));
console.log(fullName.endsWith("E"));

//9 indexOf, lastIndexOf
//indexOf - returns the position of the first occurence of a character in a string
let capital = "AAbakaliki"
console.log(capital.indexOf("a"));
//lastIndexOf - returns the position of the last occurence of a character in a string
console.log(capital.lastIndexOf("a"));

//10 charAt()
// returns the character sitting on the position checked in a string
console.log(capital.charAt(0));

//11 concat()
//joins two or more strings together
console.log(fullName.concat(" is my name"));

//12 trim()
//removes the blank spaces at the beginning and end of a string
const username = "      Rebel100     "
console.log(username.trim());

// trimStart()
console.log(username.trimStart());

//trimEnd()
console.log(username.trimEnd());

//Methods can be used to extract a part of a string
//Slice, substring, substr
//SLICE -  start included, end not included
const brand = "Balenciaga"
console.log(brand.slice(5, 10));

//subsrring - start included, end not 
console.log(brand.substring(0, 6))

//substr - start included, end not included
console.log(brand.substr(0, 5));



//TEMPLATE Literals
//allows us to format variables into a string 
// it uses backticks `` and ${} when formatting

//"The book Americanah was written by Chimamanda Ngozi Adichie was published in the year 2016"
const bookTitle = "Americanah"
const author = "Chimamanda Ngozi Adichie"
const year = "2016"

const description = `The book ${bookTitle} was written by ${author} was published in the year ${year}`
console.log(description);

//"Last night, Celta Vigo lost to Barcelona at home in the spanish league".
 
const eventTime = "Last night"
const team1 = "Celta Vigo"
const team2 = "Barcelona"
const competition = "spanish league"

const headline = `${eventTime}, ${team1} lost to ${team2} at home in the ${competition}`
console.log(headline);








































































































































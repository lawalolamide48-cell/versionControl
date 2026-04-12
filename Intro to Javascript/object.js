//Object
//it allows us to be more descriptive in naming and are denoted by {}
//{ key : value }
//These key and value pairs are called properties which are separated by a column

const person = {
    firstName: "Ade",
    secondName: "Wale",
    age: 64,
    isMarried: true,
    friends: ["John", "Jane"],
    workHours: {
        monday: "8 hours",
        tuesday: "6 hours",
    }
}
console.log(person);

//How to access properties in an object
//Dot notation and bracket notation

//Dot notation : objectName.propertyName
//access firstName, secondName, age and Jane in friends
console.log(person.firstName);
console.log(person.secondName);
console.log(person.age);
console.log(person.friends[1]);
console.log(person.workHours.tuesday);

//Bracket notation
//objectName["propertyName"]
console.log(person["firstName"]);
console.log(person["secondName"]);
console.log(person["age"]);
console.log(person["friends"][1]);
console.log(person["workHours"]["tuesday"]);

//Adding new properties to an object
person.car = "G wagon";
person.hobbies = ["Running", "Swimming", "Eating breakfast"]
person.exes = { person1 : {complexion: "dark", height: "5'8"}, person2 : {complexion: "lightSkinned", height: "6'0"} }
console.log(person);

//Reassigning a key and value pair in an object
person.isMarried = false
console.log(person);

//Removing properties from an object
delete person.car
console.log(person);

//Object Methods
//They are functions written by a developer to work on an object
const book = {
    title: "Purple Hibiscus",
    author : "Chimamanda Ngozi",
    yearPublished: 2003,
    genre : "Fiction",
    isBestSeller: true,
    rating: 4.2,
    summary: function() {
        console.log(`The book titled ${this.title} `);
    }                   
    }
   book.summary();
   //The this keyword is used to access the properties inside of a function declared  in an object and it refers to the object itself.
    console.log(book);

    //Object Destructuring
    //It is a modern and faster way of picking properties from an object
    const user = {
        username : "user001",
        fullName : "Peter Pan",
        password : "***********",
        profilePic : "Avatar",
        followers : ["Wale", "John", "Jane"],
        following : ["Elon Musk", "T-PAIN", "Ronaldo"],
        dateOfBirth : 2007,
        posts :[{ 
            title : "JS IS FUN",
            description : "I love JS a lot"
        }, {
            title : "Object Data",
            description : "Destructuring Object Data"
        }],
        likes : {
            OtherPosts : 3000,
            ownPosts : 2000,
        }
    }

    const myMainUser = {
        id: 1,  
        name: "Leanne Graham",
        username: "Bret",
        email: "Sincere@april.biz",
        address: {
            street: "Kulas Light",
            suite: "Apt. 556",
            city: "Gwenborough",
            zipcode: "92998-3874",
            geo: {
                lat: "-37.3159",
                lng: "81.1496"
            },
        },
        phone: "1-770-736-8031 x56442",
        website: "hildegard.org",
        company: {
            name: "Romaguera-Crona",
            catchPhrase: "Multi-layered cloud-based client-server neural-net",
            bs: "harness real-time e-markets"
        }
    }


        //access id, email and reassign email a new value, address (street, city longitude in Geo), company (name, catchPhrase) from the object below using the name of the object myMainUser and object destructuring
  // Destructuring with nested objects + reassigning email
const { id, email: userEmail, address: { street, city, geo: { lng } }, company: { name: companyName, catchPhrase } } = myMainUser;
const newEmail = "newemail@domain.com";
myMainUser.email = newEmail;
console.log("myMainUser.email:", myMainUser.email);


//Array Destructuring
const names = ["Susan", "Joy", "Mercy", "Ade"];
const [one, two, three] = names;
console.log(one);
console.log(two,three);



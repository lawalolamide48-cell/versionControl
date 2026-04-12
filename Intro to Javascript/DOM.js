//DOM - Document Object Model
//Helps to manipulate the HTML structure
//How to select elements
//class, id

//Getting/selecting elements
//By ID
//getElementById()

const inputUsername = document.getElementById("username");
console.log(inputUsername);

//By Class Name
//document.getElementsByClassName()
const paragraphs = document.getElementsByClassName("details");
console.log(paragraphs);

//Query Selector and Query Selector All
//They both use CSS selectors : #,.,tagName,*

//Query Selector
//selects only the first element that matches the selected tag/attribute
const paragraphTag = document.querySelector(".details");
console.log(paragraphTag);

const tagSelection = document.querySelector("div h1");
console.log(tagSelection);

//Query Selector All
//selects all the elements that matches the selected tag/attribute
const allInOne = document.querySelectorAll(".details");
console.log(allInOne);

//Methods used in interacting with contents of our elements
//textContent
//innerText
//innerHTML

//textContent
const firstP = document.querySelector("p");
console.log(firstP);
console.log(firstP.textContent);
firstP.textContent = "Greetings! Below is our login page"
console.log(firstP.textContent);

//innerText
const diff = document.getElementById("diff");
console.log(diff);
console.log(diff.innerText);
diff.innerText = "Sign in to access your account"
console.log(diff.innerText);

//innerHTML
const div = document.querySelector("div");
console.log(div);
console.log(div.innerHTML);
div.innerHTML = `<h1 class="newElement">Above is our login form</h1>`
console.log(div.innerHTML);


//How to change attributes of an element
const para = document.querySelector(".details");
console.log(para);
para.className = "rice"
console.log(para);
para.style.color = "green"


//CLASSLIST
//a list of class names
//Add a new class, remove, check if an element has a particular class name
//Add a new class name
const btn = document.querySelector("button");
console.log(btn);
btn.classList.add("arsenal");
btn.classList.add("bottle");

//Remove a class name
btn.classList.remove("arsenal");

//Check for class name
console.log(btn.classList.contains("arsenal"));
console.log(btn.classList.contains("bottle"));
console.log(btn);

//How to create Elements
//createElement()
const section = document.createElement("section");
//<section></section>
section.innerHTML = `<h1>created from JS DOM </h1>`
//<section><h1>created from JS DOM </h1></section>

//how to add element created in the dom to your page
//appendChild()

const body = document.querySelector("body");
body.appendChild(section);
console.log(body);

//How to remove an element from the DOM
//removeChild()
//body.removeChild(section)
console.log(body);

//How to replace an element in the DOM
//replaceChild()
const link = document.createElement("section");
//<a href=""></a>"
link.innerText = "Visit Google"
//<a href="">Visit Google</a>
link.href = "https://www.google.com"
//<a href="https://www.google.com">Visit Google</a>
body.replaceChild(link, section)

//RESPONDING TO USER'S INTERACTIONS
//EVENT, EVENT HANDLER
//Events are occurrences that happen in the browser, often triggered by user interactions or system actions. 
//Mouse events : click, mouseover, mouseout, mousedown, mouseup
//Keyboard events : keydown, keyup, keypress
//Form events : submit, change, focus, blur
//Window events : load, resize, scroll

//Event Handler
//A function that executes when an event occurs. it listens for the event and responds accordingly
//Ways to Attach Event Handlers
//1. Inline HTML attributes such as onclick, onChange
//2. DOM ELEMENT PROPERTY

btn.addEventListener("", () => {
    console.log("Button clicked");
    btn.style.backgroundColor = "Red";
    btn.style.color = "white";
})

//FORM HANDLING
//Refers to the process of capturing, Validating and processing user input(s) submitted through HTML FORMS using JS or other techies
//How to deal with forms
//Access the form elements
//Add event listener to the form element
//Prevent default Submission
//Validate the input
//Submitting data


//accessing form elements
const form = document.querySelector("form");

//Add event listener to the form element
form.addEventListener("submit", () => {
//Prevent default Submission (page refreshes)
event.preventDefault();

//Validate
//access input elements and values
const username = document.getElementById("username")
const errorText = document.getElementById("errorText")

//access elements' values
const usernameValue = username.value;
console.log(usernameValue);

//Validate
if(usernameValue.length < 8) {
    //display error message (feedback)
    errorText.textContent = "Username must be at least 8 characters"
    errorText.style.color = "red"
    } 
    else {
        errorText.textContent = "Form Submitted"
    }
})
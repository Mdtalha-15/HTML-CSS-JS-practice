console.log("hello world")


// async function main(){

//  const response = await fetch("https://dummyjson.com/todos/1")
//  const data = await response.json()
//  console.log(data)

//  const newElem = document.createElement("h2")
//  newElem.innerHTML = data.todo

//  document.querySelector("h1").append(newElem)
// }

// main()

// fetch("https://catfact.ninja/fact")
// .then((response)=>{
//     return response.json()
// })
// .then((data)=>{
//     //creating the element in html
//     const h2 = document.createElement("h2")

//     //giving data to the element 
//     h2.innerHTML = data.fact

//     //adding the element in the html
//     document.querySelector("h1").insertAdjacentElement("afterend", h2)
// })
// .catch((reject)=>{
//     console.log(reject)
// })



// async function getDogAsync() {
//     const response = await fetch("https://dog.ceo/api/breeds/image/random");
// const data = await response.json();

// const imageURL =  data.message

// const img = document.createElement("img")
// img.setAttribute("src", imageURL)

// document.querySelector("body").prepend(img)
// }

// getDogAsync();


//  function greet(callback){
//     callback()
//  }
//  function callback(){
//     console.log("helllo world")
//  }

//  greet()


// function greet(name, callback){
//     console.log("hello" + name)    
    
    
// }

// function aijaz(){
//     console.log("hi aijaz")
// }

// greet("talha", aijaz())


function authenticateUser(username, password) {
return new Promise((resolve, reject) => {
console.log("Authenticating user...");
setTimeout(() => {
if (username === "talha" && password === "1234") {
resolve({
username: username,
token: "abc123xyz",
message: "Authentication successful"
});
} else {
reject("Invalid username or password");
}
}, 2000);
});
}



//consumed promise using .then() and .catch()


// authenticateUser("talha", "1234")
// .then((result)=>{
//     console.log(result.message)
//     console.log("Welcome " + result.username)
// })
// .catch((error)=>{
//     console.log(error)
// })



// consumed promise using async and await


// async function loginUser() {
// try {
//     const username = prompt("Enter Username")
//     const password = prompt("Enter password")
//     const userData = await authenticateUser(username, password);
// console.log(userData.message);
// console.log("Welcome,", userData.username);
// } catch (error) {
// console.log("Authentication Failed:", error);
// }
// }
// loginUser();


async function main() {
    const response = await fetch("https://dummyjson.com/todos")
    const data = await response.json()

    data?.todos.forEach((todoObj) => {
        const div = document.createElement("div")
        
        const h2 = document.createElement("h2")
        h2.innerHTML = todoObj.todo

        const p = document.createElement("p")
        p.innerHTML = todoObj.completed

        div.append(h2)
        div.append(p)

        document.querySelector("h1").append(div)
    })



}

main()
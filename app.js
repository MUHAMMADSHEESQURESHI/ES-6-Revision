// template literals
let name = "Shees"
let message = `hello ${name} how are you ${name}`
console.log(message)

//array functions

// i)map 

// Example No 1
let arr = [2, 4, 6, 8, 9, 10, 12, 14]


let multiply = arr.map((num) => {
    return num * 4
})

console.log(multiply)

// Example No 2 

let firstNames = ["Ali", "Mustafa", "Hasan"]

let fullName = firstNames.map((a) => {

    return a + "Qureshi"
})

console.log(fullName)

// Array function Filter 

let students = [
    {
        name: "Ali",
        age: 25

    },
    {
        name: "Hasan",
        age: 18

    },
    {
        name: "Faisal",
        age: 15

    },
    {
        name: "Shees",
        age: 21

    },
]

let qualifiedStudents = students.filter((student)=>{
  return student.age > 20

})
console.log(qualifiedStudents)


// Async Await and fetch 


// Example No 1 
async function fetchusers() {
    
    const response =  await fetch("https://jsonplaceholder.typicode.com/users")
    const userdata = response.json()
    console.log(userdata)
    return userdata


}
fetchusers()

// Example No 2
// now using with try catch

async function getPosts() {

    try{  
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
    const data = await response.json()
    return data
    }
    catch(err){
      console.log("Request failed !" , err)
    }
    
    
}

getPosts().then(posts=> console.log(posts))

















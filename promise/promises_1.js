// promise using fetch()
// fetch()--> returns a promise
// reposne.json()--> also returns a promise (Reading the response body can be asynchronous, 
// especially when the response arrives in chunks.
//therefore, .json() returns a Promise that fulfills when the body has been read and parsed.)


//using try() cathc() --> async/await
async function getUser(){
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1?utm_source=chatgpt.com')
        const data =  await response.json()
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

getUser()

// using .then() and .catch()
fetch('https://jsonplaceholder.typicode.com/users/1?utm_source=chatgpt.com')
.then((response) => {
    return  response.json()
})
.then((data) => {
    console.log(data)
})
.catch((error) =>{
    console.log(error)
})
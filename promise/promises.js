// A JavaScript Promise is an object that represents the eventual completion (or failure)
//  of an asynchronous operation and its resulting value.

//• Pending >the initial state; the asynchronous operation is still running in the background.
//• Fulfilled (Resolved) > the operation finished successfully, and the Promise now holds the resulting value.
//• Rejected > the operation failed, and the Promise holds the error reason.

const promise_1 = new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task is complete.")
        resolve()
    }, 1000)
})

// The .then() method schedules a callback function to run as soon as a JavaScript Promise is fulfilled (resolved),
//  and it receives the resulting value from that Promise.
promise_1.then(function(){
    console.log("Async task resolved, promise consumed.")
})

const promise_2 = new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task 2 completed.")
        resolve()
    }, 1000)
}).then(function(){
    console.log("Async task 2 resolved.")
})

const promise_3 = new Promise(function(resolve, reject){
    setTimeout(() => {
        resolve({name: "yuji", age:"15"})
    }, 1000);
})

promise_3.then(function(user){
    console.log("user :", user)
})

const promise_4 = new Promise(function(resolve, reject){
    setTimeout(() => {
        let error = false
        if(!error){
            resolve({name: "megumi", age:"15"})
        }else{
            reject("ERROR!")
        }  
    }, 1000);
})
promise_4.then((user) => {
    console.log("user :", user)
    return user.name
}).then((name) => {
    console.log("user name :", name)
}).catch((error) =>{
    console.log(error)
}).finally(() => console.log("Promise is either resolved or rejected."))

//await: the await keyword pauses the execution of an async function until a Promise settles
//(either fulfills or rejects), returning the resolved value directly. 

// for promises with multiple async operations, we need multiple .then() , .catch() chain, that's
//why we use async/await. await--> tells the program to wait for a Promise to settle before moving 
// to the next line inside the async function.

const promise_5 = new Promise(function(resolve, reject){
    setTimeout(() => {
        let error = false
        if(!error){
            resolve({name: "nobara", age:"15"})
        }else{
            reject("ERROR!")
        }  
    }, 1000);
})

async function consumePromise_5(){
    try {
        const response = await promise_5
    console.log(response)
    } catch (error) {
        console.log(error)
    }
}
consumePromise_5()
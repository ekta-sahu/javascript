// Object.getOwnPropertyDescriptor() is used to get the property descriptor of a particular property 
// of an object.

const descriptor = Object.getOwnPropertyDescriptor(Math, "PI")

console.log(descriptor)
console.log(Math.PI)

// Object.defineProperty(Math, "PI", {
//     configurable: true
// })

console.log(Object.getOwnPropertyDescriptor(Math, "PI"))

const user ={
    name: "Ekta",
    age: 18
}
// console.log(Object.getOwnPropertyDescriptor(user, "name"))

// Object.defineProperty(user, "name", {
//     writable: false, 
//     enumerable:false
// })

console.log(Object.getOwnPropertyDescriptor(user, "name"))


for (const [key, value] of Object.entries(user)) {
    console.log(`${key} : ${value}`)
}
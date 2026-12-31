// Object.getOwnPropertyDescriptor() is used to get the property descriptor of a particular property 
// of an object.

const descriptor = Object.getOwnPropertyDescriptor(Math, "PI")

console.log(descriptor)
console.log(Math.PI)
// map :-executes a function on every element,returns a new array containing the modified values.

const num  = [1,2,3,4,5,6,7,8,9,10]

const newNum = num.map((num) => num+10 ) // returns value
// const newNum = num.map((num) => { return num+10 }) // scope --> return

console.log(newNum)

// chaning
const num1= num
            .map( (num) => num * 10)
            .map( (num) => num + 1)
            .filter( (num) => num > 40)
console.log(num1)
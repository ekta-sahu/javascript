// filter : Returns a new array containing only elements that satisfy the condition.

const a = ["Python", "Java", "C", "JavaScript"]

const value = a.forEach( (item) => { // forEach does not return any value
    return item;
})
console.log(value)

const num = [1,2,3,4,5,6,7,8,9,10]
const value1 = num.filter( (n) => n >4) // returns value
console.log(value1)

// const value1 = num.filter( (n) => {
//      return n >4
// })


const newNum = []
num.forEach( (n) => {
    if( n > 4){
        newNum.push(n)
    }
})
console.log(newNum)

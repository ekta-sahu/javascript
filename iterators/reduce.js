const num = [1,2,3,4,5]

// const initialValue = 0
// const total = num.reduce( funtion( accumlater, currentValue) {
//     return accumlater + currentValue
// } initialValue)

// const total = num.reduce( function( accumlater, currentValue) {
//     console.log(`accumlater : ${accumlater}, currentValue : ${currentValue}`)
//     return accumlater + currentValue
// },0)

const total = num.reduce((acc, currVal)=> acc + currVal, 0)

console.log(total)
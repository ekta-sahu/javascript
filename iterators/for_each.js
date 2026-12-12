// forEach :- executes a function for every element of an array, does not return a new array.
// mainly used for performing actions like printing or logging values.

const a = ["Python", "Java", "C", "JavaScript"]

// arr.forEach( function(item) {
//     console.log(item.length)
// })

a.forEach((item) => {console.log(item.length)})

function Display(item){
    console.log(item)
}

a.forEach( Display)

a.forEach((item, index, arr) => {
    console.log(item, index, arr)
})

const b = [
    {
        language :"Python"
    },
    {
        language :"JavaScript"
    },
    {
        language :"Java"
    }
]

b.forEach( (item) => {
    console.log(item.language)
})
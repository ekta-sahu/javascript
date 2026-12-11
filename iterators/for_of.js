// for of


const arr = [1,2,3,4,5]
for (const i of arr) {
    console.log(i);
}

const name  = "Harry Potter"
for (const i of name) {
    console.log(i)
}

// Map (data type) --> unique, ordered

const map  = new Map()
map.set("Ironman","Tony Stark")
map.set("Black Widow","Natasha Romonoff")
map.set("Hulk","Dr.Banner")

console.log(map)

for (const i of map) {
    console.log(i)
}

for (const [key, value] of map) {
    console.log(key, " :- ", value)
}

const obj = {
    name : "Ekta",
    age : 17,
}
// for (const [key, value] of obj) {
//     console.log(key, " :- ", value)
// }

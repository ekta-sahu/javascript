// for in

const obj={
    js : "Javacript",
    cpp : "C++",
    rb : "Ruby"
}
for (const key in obj) {
    console.log(key , " :- ",obj[key])
}

const arr = [1,2,3,4,5]
for (const key in arr) {
     console.log(key, " :- ",arr[key])
}

const map  = new Map()
map.set("Ironman","Tony Stark")
map.set("Black Widow","Natasha Romonoff")
map.set("Hulk","Dr.Banner")

// for (const i in map) { // not iteratable
//     console.log(i)
// }

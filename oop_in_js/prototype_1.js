// inheritance using prototype

const aniaml = {
    hasName: true,
    isAlive: true
}

const dog = {
    makeSound: "woof"
}

// old syntax : __proto__ (returns the prototype)

// modern syntax:
Object.setPrototypeOf(dog, aniaml)


// ---------------------------------------------------------------

const userName = "Gojo       "

String.prototype.truelength = function(){
    console.log(`${this}`)
    console.log(`string true length is : ${this.trim().length}`)
}

userName.truelength()
"Geto   ".truelength()
"  Shoko ".truelength()
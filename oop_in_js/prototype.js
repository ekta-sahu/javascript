// prototype: prototype in JavaScript is an object from which another object can inherit
//  properties and methods.

// consutructor function: A constructor function is a regular JavaScript function used to
//  create multiple objects with similar properties and methods.

// new : creates a new object >> prototype: injects a function prototype >> constructor function as
//  reference >> this: current context/ instance

// property: stores data or information about an object.
// method: a function associated with an object that performs an operation.

const heros = ["thor", "spiderman", "hawkeye"]

const heroPowers = {
    thor : "hammer",
    spiderman: "spiderweb",
    hawkweye: "arrows",

    getspidermanPower : function(){
        console.log(`Spiderman power is ${this.spiderman}`)
    }
}

// Student.prototype refers to an object associated with the Student constructor function.
// it stores properties and methods that objects created using new Student() can inherit.

Object.prototype.power = function(){
    console.log(`power is present in all objects.`)
}
// Object.prototype is the prototype from which all the objects inherits its properties and methods

heroPowers.power() 

// functions/ arrays/ string --> Object --> Null (super prototype)

heros.power()

Array.prototype.heyHeros = function(){
    console.log(`hello to all the heros`)
}

heros.heyHeros()

// heroPowers.heyHeros()
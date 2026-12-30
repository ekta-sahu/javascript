// bind() is a method used to permanently set the value of 'this' for a function.
// t creates and returns a new function with a specified 'this' value.

const user = {
    username: "Gojo",

    welcome: function() {
        console.log(`Welcome ${this.username}`)
    }
}

const greet = user.welcome.bind(user)

greet()
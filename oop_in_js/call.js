const setName = function(username){
    this.username = username
}

const user  = function(username, email, isLoggedIn){
    setName.call(this, username)
    this.email = email
    this.isLoggedIn = isLoggedIn
}

const user1 = new user("Ekta", "abc@gmail.com", true)
console.log(user1)

// call() allows you to pass the constructor's this into that other function.
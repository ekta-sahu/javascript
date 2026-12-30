class User{
    constructor(userName){
        this.userName = userName
    }

    login(){
        console.log(`User name : ${this.userName}`)
    }
}

class Teacher extends User{
    constructor(userName, email, password){
        super(userName)
        this.email = email
        this.password = password
    }

    addAssignment(){
        console.log(`A new assignment was added by ${this.userName}`)
    }
}

const teach1 = new Teacher("Gojo", "gojo@gmail.com", 1111)

//new is responsible for creating an object and binding 'this' to that object when a constructor is executed.

teach1.addAssignment()

teach1.login() // method inherited from the parent class

console.log( teach1 instanceof Teacher)

console.log( teach1 instanceof User)
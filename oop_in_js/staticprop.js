// static keyword is used to define properties and methods that belong to the class itself
//  rather than its objects (instances).

class User{
    constructor(userName){
        this.userName = userName
    }

    logIn(){
        console.log(`User name :${this.userName}`)
    }

    static createId(){
        return this.userName + "_" +  Math.floor((Math.random() + 1) *100)
    }
}

const user1 = new User("Yuji")
user1.logIn()
// console.log(user1.createId())

class Teacher extends User{
    constructor(userName, password){
        super(userName)
        this.password = password
    }
}

const teach = new Teacher("Gojo", 1111)
teach.logIn()
// console.log(teach.createId())

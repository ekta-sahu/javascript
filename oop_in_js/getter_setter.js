class User {
    constructor(email, password){
        this.email = email
        this.password = password
    }
    get email(){
        return this._email
    }
    set email(value){
        this._email = value
    }

    get password(){
        return this._password
    }
    set password(value){
        this._password = value
    }
}

//the constructor does not directly store the email and password,it invokes the setters, 
//and the setters store the values in the backing properties _email and _password

const user1 = new User("abc@gmail.com", 123)
console.log(user1)
console.log(user1.email)
console.log(user1.password)
console.log(user1)
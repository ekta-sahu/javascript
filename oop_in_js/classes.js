class Employee {
    constructor(userName, isLoggedIn){
        this.userName = userName
        this.isLoggedIn = isLoggedIn
    }

    employeeDetails(){
        console.log(`Employee name : ${this.userName} , is Logged In: ${this.isLoggedIn}`)
    }
    
}

const emp1 = new Employee("Ekta", true)

console.log(emp1)
console.log(emp1.employeeDetails())


function Employee1(userName, isLoggedIn){
    this.userName = userName
    this.isLoggedIn = isLoggedIn
}

Employee1.prototype.employeeDetails = function(){
    console.log(`Employee name : ${this.userName} , is Logged In: ${this.isLoggedIn}`)
}

const emp2 = new Employee1("Sahu", false)
emp2.employeeDetails()
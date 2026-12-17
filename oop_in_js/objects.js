const employee = {
    name: "Ekta",
    employeeId: 11,
    isLoggedIn: true,

    employeeDetails : function() {
        console.log(`Name : ${this.name}, Employee id : ${this.employeeId}`)
    }
}

//arrow functions do not have their own this. They inherit this from their surrounding scope.

console.log(employee.name)
console.log(employee.employeeDetails())

function user(userName , userId, isLoggedIn){
    this.userName = userName
    this.userId = userId
    this.isLoggedIn = isLoggedIn

    // return this // returns implicitly
}
// without the new keyword , creating another object overides the initial values
// new : used to create a new object using from a constructor function or class
const user1 = new user("gojo", 1, false)
const user2 = new user("geto", 2, false)

console.log(user1)
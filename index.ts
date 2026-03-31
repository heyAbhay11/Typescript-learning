// Array -> fixed type but not they length. you can put how many values you want to put.

// const a:string[] = ["a","d","g"]
// a.push("no")
// console.log(a)


// Tuple -> fixed size and type both.  you can only put values which written in array not more then that values.

// const a:[number,number,number] = [12,3,90]
// console.log(a)


// void -> when function not written anything the function type will be void. when function start to return something we need to write its type like (number,string,boolean)

// function greet(name :string):void{
//     console.log("hello"+ name )
// }
// greet("vicky")



// Never -> means function kabhi khatam hi nhi hoga we can use it in infinite loops
// function greet(name :string):never{
//     throw new Error ("something went wrong !")
// }
// greet("vicky")


// Type

// type USER = {name:string,age:number,isMale:boolean}

// const user: USER ={
//     name:"ritik",
//     age:20,
//     isMale:true
// }

// function greet(data:USER){
//     console.log("hello" + data.name + "your age is " + data.age)
// }
// greet(user)


// Any

// let a:any stop typescript benefit 

// a= "hellewww"
// console.log(a.toUpperCase())


// unknown -> say which type of data you can use it before of use you need to put a check than you can use it  

// let a:unknown

// a= "hellewww"

// if((typeof a) === "string")
// console.log(a.toUpperCase())
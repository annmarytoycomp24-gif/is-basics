document.write("hello world")
console.log("this is statement")
console.warn("warning")
console.error("error")

//variable Declaration
/*
these
are
command
*/
//let const var

let name1="Ann"
console.log(name1)

let salary=75000
console.log(salary)

console.log(typeof(salary))

salary=90000
console.log(salary)

const pi=3.14
console.log(pi)

//canot reassign a const value
//pi=3.1418
//console.log(pi)

var isvalid =false
console.log(isvalid)

isvalid=true
console.log(isvalid)

let myage
console.log(myage)//undefind

console.log(200+100)
console.log(200-100)
console.log(200*100)
console.log(200/100)

console.log(10%5)

console.log(5**2)

let a=10
let b=20
let 

c=a+b
console.log(`sum of ${a} and ${b} is ${c}`)

c=a++
console.log(c)

let d=++a
console.log(d)

let x=5
//x=x+5
x+=5
console.log(x)

let y=4
//y=y*4
y*=4
console.log(y)
//logical operators
// OR //
// AND &&
// NOT !
let flag1=true
let flag2=false
console.log(flag1==flag2) // value comparsion
console.log(flag1==flag2) //vale and type comparsion
console.log((flag1!=flag2) ||(2<3))
console.log((flag1!=flag2) &&(2<3))

//conditional Statement

if(5>3){
    console.log("5 is greater than 3")
}
else if (5 ==3){
    console.log("5 is equal to 3")
}
else{
    console.log("5 is equal to 3")
}
let time=new Date().getHours()
console.log(time)

if(time<12){
    console.log("good morning")
}
else if(time <= 18){
    console.log("good evening")
}
else{
    console.log("good night")
}

//loops
let sum=0
for(let i=0;i<=10;i++){
    sum+=i
}
console.log(sum)

let product=1
for(let i=0;i<=10;i++)
    {
    product*=i
}
console.log(product)

//reference types
//objects
let student={
    name:"hari",
    age:20,
    hobby:"music"
}
console.log(student)
console.log(student.name)
console.log(student.age)

//functions
//function defination
function add(){
    let a=10
let b=20
let 

c=a+b
console.log(`sum of ${a} and ${b} is ${c}`)

}
//function call
add()

function addNumber(num1,num2){
    return num1+num2
}
let result = addNumber(45,34)
console.log(result)
console.log(addNumber(40,30))

//arrays
let seasons = ["winter","summer","rainy"]
console.log(seasons)
console.log(seasons[0])
console.log(seasons[1])
console.log(seasons[2])

    for(let i=0;i<seasons.length;i++){
        console.log(seasons[i])
    }


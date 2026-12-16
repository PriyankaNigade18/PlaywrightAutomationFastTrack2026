/*
Variable:
Name of storage location to store data

IN Js we use 3 keywords to declare variable
============================================
var(not recommended) Modern Js let(Mutable) const(Immutable)

Syntax:
============
keyword variableName=value

let age=30;
const pi=3.14

DataTypes
=============
- Data types defines what type of data we store into variable
-Js is Dynamic language so Datatype is not required while declaraing any variable


Primitive 
================
1.number
2.string
3.boolean
4.undefined
5.null
6.bigInt
7.symbol

NonPrimitive
==================
Object
Array

*/
console.log("---------Number------------");

let id=101;
console.log(id);
console.log(typeof id);//number


let num1=-200;
console.log("Number 1 is: "+num1);
console.log(typeof num1);//number


let num2=78.88;
console.log("Number 2 is: ",num2);
console.log(typeof num2);//number

console.log("-----boolean-----");
//true/false
let isActive=true;
console.log("Status is: "+isActive);
console.log(typeof isActive);//boolean

let isEmployed=false;
console.log("Status is: "+isEmployed);//false
console.log(typeof isEmployed);//boolean

console.log("-----string-----");
/*
String is collection of characters
String is Primitive datatype and string is immutable object

1.single quoat 'Hello'
2.double Quoat "Hello"
3.Template string ES6 `Hello`


*/

let fname="Kiran";
console.log("First name is: "+fname);
console.log(typeof fname);//string


let email=`kiran@gmail.com`;
console.log("Email id is: "+email);
console.log(typeof email);//string


let gendar='F'
console.log("Gendar is : "+gendar);
console.log('Gendar is : '+gendar);
console.log(`Gendar is : ${gendar}`);
console.log(typeof gendar);//string

//Json string
let year=2026;
let price=98098;
let payload=`{
  "name": "Apple MacBook Pro 16",
  "data": {
    "year": ${year},
    "price": ${price},
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB"
  }
}`

console.log(payload);
console.log(typeof payload);//string


//undefined
/*
If any variable is declared without any assignment is called undefined
type and value both undefined

*/

let age;
console.log(`Age is ${age}`);//undefined
console.log(typeof age);//undefined


//null:intentionally we are declareing value as null

let address=null;
console.log("address is: "+address );//null
console.log(typeof address);//object

//bigInt
let num3=79809865768768768797897987;
console.log(num3);
console.log(typeof num3);//number

let biggestNum=79809865768768768797897987n;
console.log(biggestNum);
console.log(typeof biggestNum);//bigInt

let num4=100n;
console.log(typeof num4);//bignInt

let result=num4+biggestNum;
console.log(result);

console.log(num4+100);//TypeError: Cannot mix BigInt and other types, use explicit conversions































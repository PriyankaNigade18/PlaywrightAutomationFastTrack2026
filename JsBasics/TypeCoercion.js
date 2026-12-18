/*
Type casting: on type of data we are converting into other type

Implicit Casting(Automatic conversion--:JsEngine)/Type Coercion
Explicit casting(Manually)

number string boolean
*/
//number+boolean will convert into string
/*
Rule: When in expression string with + operator is available then number type
and boolean type convert into string
*/
let d1="200"+100+true;
console.log(d1);//200100true
console.log(typeof d1);//string

let d2=150+true+"Hello";
console.log(d2);//151Hello
console.log(typeof d2);//string

let d3=true+100+"hi"+800;
console.log(d3);//101hi800
console.log(typeof d3);//string

//string+boolean will convert into number
console.log(100-true+false);//99
//BODMAS
console.log(true*100-50*false);//100

console.log("Hello"*100);//NaN
console.log("Hello"+100)//Hello100;

//In expression if compatible string with */%- operators then it change to number

console.log("100"-50);//100-50=50
console.log(true+90-"40"+false);//51

//Explicit casting
/*
String()//constructor
Number()//constructor
Boolean()//constructor

*/
let n1=100;
console.log(typeof n1);//number
//number--->string
let numberToStringData=String(n1);
console.log(numberToStringData);//100
console.log(typeof numberToStringData);//string

//string to number(Number())
let s1="300";
console.log(typeof s1);//string
let stringToNumberData=Number(s1);
console.log(stringToNumberData);//300
console.log(typeof stringToNumberData);//number

console.log(Number("Priyanka"));//NaN
console.log(Number("768789"));//768789
/*
validate amount should be less than 10000

*/

let bill="Total amount is 6000";

let arr=bill.split(" ");

let data=arr[3];
console.log(typeof data);//string

//data-->number
let amount=Number(data);
console.log(typeof amount);//number

if(amount<10000)
{
    console.log("Valid amount test pass!");
    
}
else{
    console.log("Invalid amount Test fails!");
    
}

/*Sring+number will convert into boolean
Boolean Conversion
==================
truthy Vs falsy
==================
- Any true value in boolean context is called truthy
-Example: nonzero number + non empty string is truthy

- Any false value in boolean context is called falsy value
- Examples: 0,NaN,undefined,""(empty string),null

*/

console.log(Boolean(-90));//true
console.log(Boolean("null"));//true
console.log(Boolean(100));//true
console.log(Boolean(98.77));//true
console.log(Boolean("Jay"));//true

console.log("------------");


console.log(Boolean(""));//false
console.log(Boolean(null));//false
console.log(Boolean(undefined));//false
console.log(Boolean(NaN));//false
console.log(Boolean(0));//false



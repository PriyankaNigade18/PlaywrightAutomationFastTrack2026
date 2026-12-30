

/*
Primitive 
===============
number
string
boolean
undefined
null

nonPrimitive
================
Object
Array
Class

Typescript
==============
any,unknown,union,function based: void,never

What is Type Inference property
===============================
-Type Inference is property of Typescript
-Even though you have not declare data type , typescript will 
understand datatype based on assigned value



*/


//number
let id:number=123;
let timeout:number=30000;

console.log("id is: "+id);
console.log(typeof id);//number

console.log(`timeout is: ${timeout}`);
console.log(typeof timeout);//number

let age=26;
//age=true;//Type 'boolean' is not assignable to type 'number'.
//age="avvjhbh";//Type 'string' is not assignable to type 'number'.
console.log(age);
console.log(typeof age);


//boolean true/false

let isActive:boolean=true;
let headless:boolean=false;
console.log("Is participants are active?: "+isActive);
console.log(typeof isActive);//boolean
console.log("Headless mode: "+headless);
console.log(typeof headless);//boolean

//string
let userName:string='Jay';
let password:string="test123";
let email:string=`jay26@gmail.com`;
console.log(email);
console.log(typeof email);//string
console.log(userName);
console.log(typeof userName);//string
console.log(password);
console.log(typeof password);//string

//undefined
let browserName:undefined;
console.log(browserName);//undefined
console.log(typeof browserName);//undefined

//null
let browserVersion:null=null;
console.log(browserVersion);//null
console.log(typeof browserVersion);//object

console.log("----------Typescript-------------");
/*
any
-----------
- Typescript allows almost anything
- any type turns off type checking

Usecase: dynamic data+API
*/

let bookingId:any;
bookingId=1234;
bookingId="1234";
bookingId=true;
bookingId=null;
console.log(bookingId);//null
console.log(typeof bookingId);//object

let x:string=bookingId;
let z:number=bookingId;

/*
unknown
---------------
It is ts datatype and we use to store unknown type of data
- It maintain type safety

usecase: Testing API response

*/

let responseData:unknown;
console.log(responseData);//undefined
responseData=1234;
responseData="abcd";
console.log(responseData);//abcd
console.log(typeof responseData);//string

//Type 'unknown' is not assignable to type 'string'.
//let y:string=responseData;

let c:any=responseData;
console.log(c);

//union datatype (|)

let postalcode:string|number;
postalcode=13435645;
postalcode="765786876";
postalcode="hjhghj8798";
//postalcode=true;//Type 'boolean' is not assignable to type 'string | number'.

console.log(postalcode);
console.log(typeof postalcode);

//functions : void , never



















export {}
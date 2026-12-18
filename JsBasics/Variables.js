/*
Variable 
===========
Name of storage location is called variable

In Js 3 keywords we use to declare variable
---------------------------------------------
var, let , const

var(Older/not recommended)
======================
-Scope: Global + function
-Var is fully hoised
-Redeclaration is allowed
-Reassignment is allowed

modern syntax
-----------------
let
=============
-Scope: Global + Block scope
-For Mutable data use let
-let is hoisted but let initialize in temporal ded zone so 
if you try to access before delcration then you wil get Refrence error
- Redecalartion is not allowed
- Reassignment is allowed

const
================
-Scope: Global + Block scope
-For Immutable data use const
-const is hoisted but const initialize in temporal ded zone so 
if you try to access before delcration then you wil get Refrence error
- Redecalartion is not allowed
- Reassignment is not allowed


Syntax:
===========
let id=101;
let name="Jay";
*/

//function call
startBrowser();
//runApp();//ReferenceError: Cannot access 'runApp' before initialization
//stopBrowser();//ReferenceError: Cannot access 'stopBrowser' before initialization

//rdeclaration is allowed
var id=101;
var id='abcd';
console.log(id);//abcd

//reassignment
id=201;
console.log(id);//201

console.log("------------");
//let : redeclaration is not allowed and reassignment allowed

let toolName="Playwright";
//let toolName="Selenium";//Cannot redeclare block-scoped variable 'toolName'.

toolName="Selenium";//reassignment
console.log(toolName);//Selenium

//const : redeclaration and  reassignment not allowed

const pi=3.14;
//const pi=3.15;//Cannot redeclare block-scoped variable 'pi'.
//pi=3.15;//TypeError: Assignment to constant variable.

console.log("---------Global scope---------");

var fname="Smita";
let email="smita@gmail.com";
const location="UK";
console.log(fname);
console.log(email);
console.log(location);


/*
Functions
================
1.Function declaration
2.Function Expression
    2.1.Anonymous function(Function without name)
    2.2.Arrow function(Short hand function)


    Syntax: function declaration
    =========
    function show()
    {
    statment
    }

    //call 
    show()
*/

function display()
{
    console.log(fname);
console.log(email);
console.log(location);
}

//call
display();

console.log("----Functional scope------");

let browserName="Firefox";//global

function testBrowser()
{//local scope
    var browserName="Chrome";//local
    let version=159.89;
    const vendor="Google";
    console.log(browserName);
    console.log(vendor);
    console.log(version);
      
}

//call
testBrowser();

console.log(browserName);//ReferenceError: browserName is not defined
   // console.log(vendor);//ReferenceError: vendor is not defined
    //console.log(version);


//Block scope : {} if block: let and const

if(true)
{
    let automationTool="Playwright";
    const toolVersion=165;
    console.log(automationTool+" : "+toolVersion);
    

}
// console.log(automationTool+" : "+toolVersion);//ReferenceError: automationTool is not defined

console.log("--------------");

var x=10;
console.log(x);//10
if(true)
{
    var x=20;
}

console.log(x);//20

console.log("------");

let y=10;
console.log(y);//10
if(true)
{
    let y=20;
}

console.log(y);//10

console.log("------");

var a=10;
console.log(a);//10
function test2()
{
    var a=20;
    console.log(a);//20

    if(true)
    {
        var a=30;
    }
    console.log(a);//30
    
}


//call
test2();

console.log(a);//10

console.log("--------------------");
let b=10;
console.log(b);//10
function test3()
{
    let b=20;
    console.log(b);//20
    if(true)
    {
        let b=30;
        console.log(b);//30
        
    }
    
    console.log(b);//20
   
}
test3();
console.log(b);//10







console.log("-----hoisting rule-----");
//var is fully hoisted

console.log(t1);//undefined
var t1=100;
console.log(t1);//100

//let and const are partially hoisted

//console.log(t2);//ReferenceError: Cannot access 't2' before initialization
let t2=200;
console.log(t2);//200

//console.log(pi2);//ReferenceError: Cannot access 'pi2' before initialization
const pi2=3.14;
console.log(pi2);


//function declaration is fully hoisted but Anonymous function +Arrow function is not fully hoisting

function startBrowser()
{
    console.log("This is function declaration syntax");
    
}


let runApp=function()
{
console.log("This is Anonymous function");

}


let stopBrowser=()=>{
    console.log("This is Arrow function");
    
}






console.log("------------------");

console.log(undefined+100);//NaN Not anumber
console.log("Hello"/5);//NaN
console.log(10/0);//Infinity
console.log(-90/0);//-Infinity
console.log(0/7);//0

//Type Coercion(Type casting: on type of data we are converting into other type)



















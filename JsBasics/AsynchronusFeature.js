
//Synchronous: sequential execution

for(let i=1;i<=5;i++)
{
    console.log("Hello");
    
}

/*
What is Asynchrouns
=======================
Some tasks may require extra time to complete, such as:

• API calls
• Database operations
• File operations
• Timers
• Network requests

JavaScript does not have to wait for these tasks to complete.
It can continue executing other code while the asynchronous
task is in progress.

Once the asynchronous task is completed, JavaScript handles
its result through the Event Loop.

Therefore, asynchronous programming helps JavaScript
perform time-consuming operations without blocking
the execution of other code.
*/

console.log("-----------------");

// console.log("program started.....");

// setTimeout(() => {
//     console.log("Pizza needs total 4sec.....");
    
// },4000);//4sec

// console.log("program ends.....");
console.log("--------Promise concept-------");
/*
Promise
-------------
A Promise is an object used to managing asynchronous operataion
- promise allow you to write code that continue after a specific event occur
- Promises enabled the handling of data that is not currently available
but will be available in the future

- A promise has 3 states pending, resolve and reject
pending: This is initial state when the promise is neither fullfilled or rejetcted

fullfilled: This state means asynchronous operation associated with
promise has been successfully completed

Rejected: This state indicates that the asynchronus operation has failed
or been rejected

setteled
============
-when promise is either fullfilled or rejected it enter the settled state
-In this state there are two important methods
1.then():
------------
when promise successfully transitions to the fullfilled state, then method
allows you to specify a callback function that will work with completed data
-this is used to define what should happen when a successfull result is obtained

catch():
-----------
when promise transitions to the "rejected" state the catch method let you specify
a callback function that will work with rejected error
-This is used to handle situation where the operation fails


Example: Food order
Food is being prepared--->pending
Food is ready------->fullfill(Resolve)
Order is reject/fail---->reject

*/


//How to design promise:development

let placeOrder=new Promise((resolve,reject)=>{

                    let orderStatus=false;
                    setTimeout(() => {
                        
                        if(orderStatus)
                    {
                        resolve("Food is ready!");
                    }else
                    {
                        reject("Order Rejected!");
                    }
                    },2000);
                    
                })

                //call
           // console.log(placeOrder);//Promise { 'Food is ready!' }
                
//console.log(placeOrder);//Promise { <pending> }


//handle the promise you will get result: then() and catch()===>async and await keyword

//setted down
// placeOrder.then((result)=>{//here result variable name
// console.log("Result:"+result);

// }).catch((error)=>{//here error is variable name

//     console.log("Error:"+error);
    
// })

console.log("----------------");


let p1=new Promise((resolve,reject)=>{
resolve("Promise is succeed!");
})

// p1.then((res)=>{
// console.log(res);

// })

//resolve promise
let p2=Promise.resolve("Promise pass!");
console.log(p2);//Promise { 'Promise pass!' }
// p2.then((res)=>{
// console.log(res);

// })

//reject promise
//let p3=Promise.reject("Promise Fail!");
//console.log(p3);
// p3.catch((err)=>{
// console.log(err);

// })

console.log("-------------------");

//Function which returns promise

function getTestStatus()
{

    return new Promise((resolve,reject)=>{

        setTimeout(() => {
            resolve("Test case pass!")
        }, 2000);

    })
}

//console.log(getTestStatus());//Promise { <pending> }

//way1: traditional then().catch()

getTestStatus().then((res)=>{
console.log(res);

})//Test case pass!

console.log("-------------------");

//way2: async and awit keyword
/*
to handle promise we use async function and method which 
returns promise before that method use await keyword

*/

async function testStatus()
{
    //'await' expressions are only allowed within async functions and at the top levels of modules.
    console.log(await getTestStatus());
    
}


//call
testStatus();//Promise { <pending> }











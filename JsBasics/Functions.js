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



function show()
{
    console.log("This is function declaration");
    
}

//call
show();//This is function declaration
console.log(typeof show);//function

console.log("---------------");

//Anonymous function:function without name
let test1=function()
                {
                    console.log("This is Anonymous function is calling...");
                    

                }

//call
test1();
console.log(typeof test1);//function

console.log("---------------");

//Arrow
let test2=()=>{console.log("This is arrow function is calling....")}

//call
test2();
console.log(typeof test2);//function

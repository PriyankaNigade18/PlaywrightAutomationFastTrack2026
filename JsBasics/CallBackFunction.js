

/*
Call Back function/higher oreder function
-------------------------------------------
When any function itself pass as a parameter to other function then that function
becomes call back 

*/


function add(num1,num2)//num1 and num2 are local variable
{
console.log("Addition is: "+(num1+num2));

}

//call
add(100,200);


//return keyword
function information()
{
    return "Playwright is E2E automation framework";
}

//information();

let message=information();
console.log(message);
//OR
console.log(information());

//call back function

function sub(num1,num2)
{
console.log("Subtraction is : "+(num1-num2));

}


function multiply(num1,num2)
{
console.log("Multiplication is : "+(num1*num2));

}


function div(num1,num2)
{
console.log("Division is : "+(num1/num2));

}


function modulus(num1,num2)
{
console.log("Modulus is : "+(num1%num2));

}


//Business logic
function calculation(num1,num2,callBack)//callBack is function here
{
    callBack(num1,num2);
}

//call
calculation(90,10,modulus);
calculation(8888,676,add);
calculation(8798,44,multiply);

//array--->forEach() map() filter()

let arr=[10,20,30,40,50];

console.log(arr);

for(let i=0;i<arr.length;i++)
{
    console.log(arr[i]);
    
}

for(let i of arr)
{
    console.log(i);
    
}

//forEach():Iterate array and perform basic operation
//forEach calls the callbackfn function one time for each element in the array.
arr.forEach((element)=>{ //element here is variable name

    console.log(element);
    
})


let fname="Priyanka";
console.log(fname.toUpperCase());

//map():tranformation of array

let loc=['pune','mumbai','delhi'];

console.log(loc);

//loop
for(let i of loc)
{
    console.log(i.toUpperCase());
    
}
console.log("------------------");


loc.map((locdata)=>{//here locdata is variable name
console.log(locdata.toUpperCase());

})

console.log("-------------");
let footerLinks=['Aboutus','Help','PrivacyPoilcy'];
// add Amazon as prefix to these footerlink
for(let i of footerLinks)
{
    console.log("Amazon"+i);
    
}

console.log("-------------");
//map
footerLinks.map((i)=>{
console.log("Amazon"+i);

})
console.log("-------------");
//map() returns result as array[]
let res=footerLinks.map((i)=>{

    return "Amazon"+i;
})

console.log(res);

//filter()
let num=[1,2,3,4,5,6,7,8,9,10];
//find even numbers from array

for(let i of num)
{
    if(i%2===0)
    {
        console.log(i);
        
    }
}

let evenNumbers=num.filter((i)=>{
                        return i%2===0
                        })

console.log(evenNumbers);

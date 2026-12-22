

/*
Object
=======
-Any real world entity which has state and brhaviour is called object
-Js object is key & value pair
-Object is instance of a class

class
==========
- blueprint/template where wecan describe object details is called class

1.Object Literal
2.Class level object
*/

console.log("---------Object Literal-----");

//empty object
let user={};
console.log(user);//{}
console.log(typeof user);//object


let person={
    id:101,
    fname:"Sarang",
    profile:"QA",
    //method
    show:function()
    {
        console.log("This is show function");
        
    }
}
console.log(person);
console.log(typeof person);//object
//CRUD
/*
To read any property from object
------------------------------------
1. dot notation
------------------
objectname.key

2.square bracket notation
---------------------------
objectName['key']
*/

console.log(person.id);
console.log(person.fname);
console.log(person.profile);
console.log(person['id']);
console.log(person['fname']);
console.log(person['profile']);

//add new property
person.address="Pune";
console.log(person);

//Modification 
person.profile="SDET";
console.log(person);

//delete any property from object
delete person.address;
console.log(person);


//call
person.show();

console.log("---------------");

//Array/string-->for...of loop
//Object--->for...in loop/ Object interface and its method

let student1={
    sid:1010,
    sname:"Kiran",
    subject:"Testing"
}


let arr=[10,20,30,40];
//index 0    1   2  3

console.log(arr[2]);
console.log(arr.length);//4

console.log("--------");

for(let i=0;i<arr.length;i++)
{
    console.log(arr[i]);
    
}


//for...of loop iterates over values and it is applicable for string and array
//for...in loop iterates over index/keys and it is applicable for Object
console.log("---for of loop-------");

for(let i of arr)
{
    console.log(i);
    
}
console.log("------for in loop----------");
//array-->index
for(let i in arr)
{
    console.log(i);
    
}

console.log("-----For...in loop-----");
//object--->key
for(let i in student1)
{
    console.log(i);
    
}

console.log("---------------");

//keys() values() and entries()---->Object interface
//Returns the names of the enumerable string properties and methods of an object.
let allKeys=Object.keys(student1);
console.log(allKeys);

//Returns an array of values of the enumerable own properties of an object
let allValues=Object.values(student1);
console.log(allValues);

//Returns an array of key/values of the enumerable own properties of an object
let allData=Object.entries(student1)
console.log(allData);


//how to copy any array ...spread operator
let first=[10,20,30,40];
let second=[100,200,...first];
console.log(first);
console.log(second);

//how to copy any object

console.log(student1);
let student2={...student1};
console.log(student2);

student2.sname="Pooja";
student2.sid=2020;

console.log(student2);



//Array destructuring and Object destructuring(Fixture)
//It is clean way to extract properties from Object and store into variable

let product=['Monitor','keyboard','Mouse','Harddrive'];

let [p1]=product;
console.log(p1);//Monitor

let [p11,p22,p33]=product;
console.log(p11,p22,p33);//Monitor keyboard Mouse

let [p5]=product.slice(-1);
console.log(p5);//Harddrive

//Object destructuring variable name and key name must be same
let customer={
    cid:1010,
    fname:'Sarang',
    lname:'Purohit',
    address:'Pune',
    postancode:"411047",
    phno:76897098,
    age:26,
    profile:"QA"

}


let {profile,phno}=customer;
console.log(profile+":"+phno);



function placeOrder({fname,phno,address,cid})
{
console.log("Order placed for customer:"+fname);
console.log(phno,address,cid);
}

//call
placeOrder(customer);




















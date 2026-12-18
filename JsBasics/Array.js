/*
Array
===========
- It is Dynamic data structure
- Array can store collection of data/element
- Array is single variable can store collection of data
- Array is 0 index based
- Array is non primitive

Syntax
=========
let arraVariable=[val1,val2,val3...n]

Ways to declare
------------------
1.Array literal
2.Array constructor
3.Array.of()...ES6

Types of Array
----------------
1.Single dimensional (1D)
2.Multi dimensional (2D)

Iteration techniques
-----------------------
1.Simple for loop
2.for...of loop---applicable for string and array

3.for...in loop--applicable for object

*/



console.log("---------------");

let arr=[];
console.log(arr);//[]
console.log(typeof arr);//object

let id=[101,201,301,401,501];
//index: 0   1   2   3   4

console.log(id);

console.log("Total elements in id array: ",id.length);
console.log(id[4]);//501
console.log(id[2]);//301
//Wrong index
console.log(id[9]);//undefined
console.log(id[-4]);//undefined

let location=["Pune","Mumbai","Delhi"];
console.log(location);
console.log(location.length);
console.log(location[0]);//Pune

console.log(location[3])//undefined

//Mix type 
let employeeData=["Sarang","Pune",30,'M',true,87989089,89.77];
console.log(employeeData);

console.log("--------array Methods------------");

//insertion push() & unshift()

let color=["Red","Pink","Blue","White"];
console.log(color);//[ 'Red', 'Pink', 'Blue', 'White' ]

//push():Appends new elements to the end of an array, and returns the new length of the array.
color.push("Black");
console.log(color);//[ 'Red', 'Pink', 'Blue', 'White', 'Black' ]
color.push("Greeen","Orange");
console.log(color);//[ 'Red', 'Pink', 'Blue', 'White', 'Black','Green','Orange' ]

//unshift():Inserts new elements at the start of an array, and returns the new length of the array.
color.unshift("Yellow");
console.log(color);//['Yellow', 'Red', 'Pink', 'Blue', 'White', 'Black','Green','Orange' ]

//delete: pop() and shift()
//pop():Removes the last element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.
let deletedEle1=color.pop();
console.log(deletedEle1);//'Orange'
console.log(color);//['Yellow', 'Red', 'Pink', 'Blue', 'White', 'Black','Green']


//shift():Removes the first element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.
let deletedEle2=color.shift();
console.log(deletedEle2);//Yellow
console.log(color);


//delete between elements: splice() vs slice()---?:optional parameter

//splice(startindex,deletecount,insertelement?):Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.

console.log(color);//['Red', 'Pink', 'Blue', 'White', 'Black','Green']
                //     0        1       2       3       4        5 
//delete blue
// let deletedColors1=color.splice(2)
// console.log(deletedColors1);//[ 'Blue', 'White', 'Black', 'Greeen' ]

// console.log(color);//[ 'Red', 'Pink' ]

//starts with index 2 and delete count1
let deletedColors1=color.splice(2,1)
console.log(deletedColors1);//[ 'Blue']

console.log(color);//[ 'Red', 'Pink', 'White', 'Black', 'Greeen' ]
//index                0       1    
//delete pink and white
let deletedColors2=color.splice(1,2);
console.log(deletedColors2);//Pink', 'White'
console.log(color);//[ 'Red', 'Black', 'Greeen' ]

//delete green and add pink white blue
color.splice(2,1,"pink","white","blue");
console.log(color);

//add at 3rd position yellow
color.splice(3,0,'Yellow');

console.log(color);//[ 'Red', 'Black', 'pink', 'Yellow', 'white', 'blue' ]
//index               0         1        2        3       4        5


//startindex.......endindex-1
let slice1=color.slice(2,5)//pink', 'Yellow', 'whit
console.log(slice1);//[ 'pink', 'Yellow', 'white' ]
console.log(color);

//read left to right
//-index              -6         -5     -4      -3      -2         -1 
console.log(color);//[ 'Red', 'Black', 'pink', 'Yellow', 'white', 'blue' ]
//index               0         1        2        3       4        5
console.log(color.slice(2));//[ 'pink', 'Yellow', 'white', 'blue' ]

//slice of last 2 colors
console.log(color.slice(-2));//[ 'white', 'blue' ]

//based on -ve index 'Black', 'pink', 'Yellow
console.log(color.slice(-5,-2));//[ 'Black', 'pink', 'Yellow' ]

console.log(color.slice(-6,3));//[ 'Red', 'Black', 'pink' ]

console.log(color);

//includes():Determines whether an array includes a certain element, returning true or false as appropriate.
console.log("Search fo white color?: "+color.includes('white'));

console.log("Search for green?:"+color.includes("Green"));//false































/*
Class
==========
- blueprint/template where we can describe object details is called class

constructor
============
- It is special method which is used to initialize object
- Constructor get called at the time of Object creation
- In Js we use new keyword to create any object
- In Js only one constructor allowed


this keyword
===============
-this is keyword which refers current class object(data/method)
- anything from current class we can access using this keyword

*/

class StudentData
{
    //data:global data and public data
     sid;
     sname;
     address;
     phno;


    //constructor
    constructor(id,name,address,phno)//local data
    {
        //assigning local data to public data
        this.sid=id;
        this.sname=name;
        this.address=address;
        this.phno=phno;
    }

    //SyntaxError: A class may only have one constructor
    // constructor()
    // {

    // }

    //methods
display()
{
    console.log("Student id is: "+this.sid);
    console.log("Student name is: "+this.sname);
    console.log(this.address);
    console.log(this.phno);
    
    
}
}

//Object
let s1=new StudentData(101,"Kiran","Pune",89080909);
s1.display();

console.log("-------------------------");


let s2=new StudentData(102,"Swathi",'Mumbai',77777);
s2.display();





//Live Assignment:
/*
Create EmployeeData class define empid,empname,empsalary and create one method show() 
ane create 5 objects
*/

//call back function Array Method map() filter() foreach()


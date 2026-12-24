


export function test1()
{
    console.log("This is function declaration is calling....");
    
}

export let browserName="Chrome";


export class Product
{
    pid;
    pname;
    constructor(pid,pname)
    {
        this.pid=pid;
        this.pname=pname;

    }

    disply()
    {
        console.log("Product id is: "+this.pid);
        console.log("Product name is: "+this.pname);
        
        
    }
}

//export {browserName,test1,Product};



//fetch():Promise<Response>
// let response=fetch("https://api.restful-api.dev/objects");
// console.log(response);//Promise { <pending> }


//solution
async function testAPICall()
{
    let response=await fetch("https://api.restful-api.dev/objects");
    console.log(response);

}

//call
//testAPICall();

console.log("----------------------");
//Promise.all()


let p1=new Promise((resolve,reject)=>{
            setTimeout(() => {
                resolve("Promise1 completed1")
            }, 2000);
            })


let p2=new Promise((resolve,reject)=>{
            setTimeout(() => {
                resolve("Promise2 completed")
            }, 1000);
            })


let p3=new Promise((resolve,reject)=>{
            setTimeout(() => {
                resolve("Promise3 completed")
                //reject("Promise3 Failed!")
            }, 3000);
            })


            // let [r1,r2,r3]=await Promise.all([p1,p2,p3]);
            // console.log(r1,r2,r3);
            

            Promise.all([p1,p2,p3]).then((res)=>{
                console.log(res);
                
            }).catch((err)=>{
                console.log(err);
                
            })
            









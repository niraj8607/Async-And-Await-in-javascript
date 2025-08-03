const h1 = document.querySelector("h1");

function colorChange(color){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
        const num = Math.floor(Math.random() * 5)+1;
        if(num > 3){
            reject("Promise rejected");
            return;
        }
        h1.style.color = color;
        resolve();
        },1000);
    });
}

async function demo(){
    try{
    await colorChange("red");
    await colorChange("green");
    await colorChange("black");
    await colorChange("orange");
    }catch(e){
        console.log(e);
    }
   
}

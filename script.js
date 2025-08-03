//async key word

async function greet() {
    return "hello World!";
}

greet()
.then((result) => {
    throw "Weak connection";
    console.log("Promise was resolved");
    console.log("Success", result);
})
.catch((error) => {
    console.log("Error was", error);
});

//using arrow function
// let demo =async () => {};

//await
function getNum() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const num = Math.floor(Math.random() * 10) + 1;
            console.log("Generated:", num);
            resolve(num); 
        }, 1000);
    });
}

async function demo(){
     await getNum();
     await getNum();
     await getNum();
}
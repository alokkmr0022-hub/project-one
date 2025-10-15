// let firstpromise = new Promise(( resolve,reject) => {
//     console.log("alok");
//     reject(new Error("interval sever error"))
// });


// function sayName() {
//     console.log("alok");
// }
// setTimeout(sayName, 1000);


// let firstpromise = new Promise(( resolve,reject) => {
//     setTimeout(function sayName(){
//        console.log("alok kumar");
//     }, 15000) ;
//     resolve(1);
// });


// let promise1 = new Promise((resolve, reject) => {
//     let sucess = false;
//     if(sucess){
//         resolve("promise fullfilled");
//     }
//     else{
//         reject("promise rejected");
//     }
// });
// promise1.then((message) =>{
//     console.log("the ka message" + message);
// }).catch((error) => {
//     console.log("Error:" + error);
// });


let promise1 = new Promise((resolve, reject) => {
    setTimeout(resolve, 1000, "first");
})
let promise2 = new Promise((resolve, reject) => {
    setTimeout(resolve, 2000, "second");
})
let promise3 = new Promise((resolve, reject) => {
    setTimeout(resolve, 4000, "third");
})
Promise.all([promise1, promise2, promise3])
.then((values) => {
    console.log(values);
})   



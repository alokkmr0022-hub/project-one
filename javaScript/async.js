// async function getData() {
//     setTimeout(function() {
//         console.log("i am inside Time block");
//     },3000);
// }
// getData();

//get request async fn
// async function getData() {
//     let response = await fetch('https://jsonplaceholder.typicode.com/posts')
//     let data = await response.json();
//     console.log(data);
// }
//   getData();  
  

const myHeaders = new Headers();
myHeaders.append("content-type","application/json");

const url = "https://jsonplaceholder.typicode.com/posts";
const option = {
     method: "post",
    body: JSON.stringify({username: "alok kumar"}),
    headers: myHeaders,
}; 
   
async function getData() {
    const response = await fetch(url,option);
    let data = await response.json();
    console.log("my data:", data);
}
getData();

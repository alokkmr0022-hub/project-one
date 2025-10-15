
// function outerFunction() {
//   let name = "Alok";

//   function innerFunction() {
//     let name = "kumar"
//     console.log(name); 
//   }

//  innerFunction();
// }

// outerFunction();


function outerFunction() {
  let name = "Alok";

  function innerFunction() {
    console.log(name); 
  }

   return innerFunction;
}

let inner = outerFunction();
inner();
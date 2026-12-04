const appName = "Relay";

function createOrder(){
    const orderStatus = "created";

    console.log(appName +" "+ orderStatus + "!"); 
    // accessing global scope and function scope variables inside the function
}

createOrder();
console.log(appName); // global scope variable
//console.log(orderStatus); // function scope variable
// Output when we try to access orderStatus: ReferenceError: orderStatus is not defined
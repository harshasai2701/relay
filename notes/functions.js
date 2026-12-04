function publishEvent(event){
    return event;
}; 
// here event is an object which we are passing to function and returning from function

const publish = publishEvent; // assign a function to variable

console.log(publish({
    type : "create"
})); 

// publish({type : "create"}) will return { type : "create" } and it will be logged on console.
// here publish references to publishEvent when assigned

// Three ways to write a function
function functionDeclaration(a){
    console.log(a);
}

const functionExpression = function(b){
    console.log(b);
}

const arrowFunction = (a,b) =>a+b;


//Closures : a function together with its lexical environment 

function createCounter(){
    let count = 0;
    return function(){
        count++;
        return count;
    };
};

const counter = createCounter();
counter();
counter();
counter();

// here the function() inside the createCounter is directly accesssing the variable in its lexical parent and doing direct addition to it 
// so even after the execution of function the incremented value of count does not change.
// so everytime counter() is called the count will be incremented
// here the inner function() + scope of its lexical parent createCounter() together is a closure.
// if we write another line const counter1 = createCounter(), this wont be depenedent on the counter()



// Higher Order Functions :
// Functions that accepts other functions as argument, returns a function or does both operations.

function greet(name){
    return `Hello ${name} !`;
};

function getDetails(name){
    return `Fetching detials of : ${name}`;
}

function obeyUser(name, whatToDo){
    console.log(whatToDo(name));
}

obeyUser("Harsha", greet);
obeyUser("User1", getDetails);
//Output ----------- Hello Harsha ! , Fetching detials of : User1


// Modules - a reusable unit of code with its own scope and interface to expose a functionality 
// require() loads a module, module.exports define what functionality a module will expose to other files
// Objects are the collection of key value pairs that represents structured data

const user = {
    name : "Harsha",
    age : 24
};

//const userDetails = user; 
// in the above line both user, userDetails refers to same object in the memory
// so if we do something like userDetails.age = "25" , then even if access user.age we will see 25 as they refer to same memory space.

// The process of changing the content of object in place ( without creating new objects ) is called Mutation.

// If we want the user obj unaffected , then we can spread the user obj.

const userDetails = {...user};
userDetails.age=25;
console.log("user :",user);
console.log("userDetails :",userDetails);
//Output -- user : { name: 'Harsha', age: 24 } userDetails : { name: 'Harsha', age: 25 }

//Spread operator works only if the values are primitives , if values are also objects then it copies the reference to the object memory.

const original = {
    name : "Original",
    day : "Monday",
    location : {
        city : "Hyderabad",
        code : "01"
    }
};

const copy = {...original};
copy.name="Copy"; // change is done only copy obj
copy.location.city="Bangalore"; // change is done in both original and copy obj

console.log("original : ", original);
console.log("copy :", copy);
// Output ---------------------------------------------------------- 
// original :  {
//   name: 'Original',
//   day: 'Monday',
//   location: { city: 'Bangalore', code: '01' }
// }
// copy : {
//   name: 'Copy',
//   day: 'Monday',
//   location: { city: 'Bangalore', code: '01' }
// }
//------------------------------------------------------------------

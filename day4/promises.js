let response = fetch("https://jsonplaceholder.typicode.com/posts");

// console.log(response);

// response
// .then((res)=>res.json())
// .then((data)=>console.log(data))
// .catch((err)=>console.log(err.message));


// setTimeout(()=>{
//     console.log(response);
    
// } , 3000)




// response 
// .then((res)=>res.json())
// .then((data)=>data.forEach((res)=> console.log(res.title))
// .catch((err)=> console.log(err.message)))



let responses = await fetch("https://jsonplaceholder.typicode.com/posts");
// console.log(response);
// console.log("end of file")

let data =  await response.json();
console.log(data);
console.log("end of file")



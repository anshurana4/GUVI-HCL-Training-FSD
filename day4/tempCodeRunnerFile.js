let response = fetch("https://jsonplaceholder.typicode.com/posts");

console.log(response);

response.then(res=>console.log(res.json()));
response.catch(err=>console.log(err));
console.log(response)


// let data = await response.json();
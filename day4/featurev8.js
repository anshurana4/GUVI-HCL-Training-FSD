const number = [1 ,2 ,3 ,4 ,5, 6, 7];
for(let i = 0; i<number.length; i++){
    console.log(number[i]);
}


//number.forEach((n , i)=> console.log(i , n));
//number.map((n)=> console.log(n));


// console.log(number.filter((n)=>n < 15));



class Employee{
   // Employee() it treat as function{
   constructor(empid , name , age){
    this.empid = empid;
    this.name = name;
    this.age = age;
        console.log("employee Created")
    }
    printempolyee(){
        console.log("empid=" , this.empid);
        console.log("name=" , this.name);
        console.log("age=" , this.age)
        
    }
}

let emp = new Employee(1001 , "diksha" , 20);
emp.printempolyee();
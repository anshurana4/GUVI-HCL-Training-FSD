// CallBack

function greet(name , callback){

    console.log("hello" , name);
    // console.log(callback); //variable
    callback();
    
}

function m1(){
    console.log("welcome");
    
}


greet("john" , m1)



function calcuate(a , b , callback){
    let c = a + b;


}
function m1(result){
  console.log("result=" , result);
  
}

calcuate( 4 , 5 , print);






//avoid callback hell:-use promises.


function validateCart(cartId){
    console.log("cart validated");
    return {cartId , total:10}
}
function processspaymen(amount){

    console.log(`2: charged:" , ${amount}`);
    return {tid: "txn-123"}
}
function createorder(tid){
    console.log(`13: order created with ${tid}`);
    
}
function sendInvoice(oid){
    console.log(`4: Invoice sent with orderid ${oid}`);
    

}

// try{
//     let amt = validateCart(111);
//     let tid = processspaymen(amt);
// }
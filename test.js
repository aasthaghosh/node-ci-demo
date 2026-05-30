const add=require('./index.js');
if(add(2,3)==5){
    console.log("Test case passed successfully")
}else{
    throw new Error("Test failed: add(2,3)!=5")
}
//1
function multiply(x,y){
    return x*y
}
//2
function calculate(x,y,multiply){
   return multiply(x,y)
}
//3
function display(result){
    console.log(result)
}
//4
var result=calculate(2,8, multiply)
display(result)
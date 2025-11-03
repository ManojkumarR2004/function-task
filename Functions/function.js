// Normal Function
function hello() {
    console.log('Hello World');
    
}
hello();
// function add
function add(a,b){
    console.log(a+b);
}
add(10,20)
// function sub
function multiply(a,b){
    console.log(a*b);
}
multiply(20,6);
// function greet
function greetings(name){
    console.log('Hello ',name);
}
greetings('Yusuf')

// function Declaration
function OddEven(a){
    if (a%2 === 0) {
        console.log('Even');
    } else {
        console.log('Odd');
        
    }
}
OddEven(32)

function findLarge(a,b,c){
    if (a > b && a > c){
        console.log(a);
    } else if(b > a && b > c){
        console.log(b);
    }
    else{
        console.log(c);
    }
}
findLarge(100,40,101);

//Arrow Function
let a = (number) => number >= 0 ?'Positive':'Negative';
console.log(a(2));
                    
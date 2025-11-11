function sum(num){

    let totalSum = 0;

    if(typeof num === "number" && num % 1 === 0 ){ 
        for (let i = 0; i <= num; i++) {
            totalSum += i;
        }
        console.log("Total: " + totalSum);
    } 
    else {
        console.log("The value passed is not an integer number");
    }
}
sum(5)


function factorial(number){
        let totalSum = 1;
        for (let i = 1; i <= number; i++) {
            totalSum *= i;
        }
        console.log("Total: " + totalSum);
}
factorial(4)

function funkyMath(args) {
    if (args.length === 2) {
        return args[1] - args[0];
    } else if (args.length === 3) {
        return args[0] + args[1] + args[2];
    } else if (args.length === 4) {
        return (args[0] + args[1]) / (args[2] + args[3]);
    } else {
        return "Invalid number of arguments";
    }
}
console.log(funkyMath(5, 10));
console.log(funkyMath(1, 2, 3)); 
console.log(funkyMath(8, 2, 3, 5));

function removeOdd(){
   let allnumbers = [1, 2 , 33, 45, 6,44]
   let odd = []
   for (let i = 0;  i < allnumbers.length; i++ ){
        if (allnumbers[i] % 2 != 0){
            odd.push(allnumbers[i]);    
        }
    }
    console.log("Odd: " + odd)
}
removeOdd()

const me = {
    firstName: "Liyema ABIGAIL",
  lastName: "MKOLISO",
  age: 22,
  favourite_colour: "Green",
  dream_car : "BMW" , 
}
me.favourite_food = "Pizza"
delete me.age

console.log(me)

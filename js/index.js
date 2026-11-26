// Q1
// var name = prompt("enter your name")
// var age = prompt("enter your age")
// var year = 2026 - age
// console.log(`Hello ${name}! You are ${age} old and you were born in ${year}`)

//Q2
// var egpAmount = prompt("Enter amount in EGP")
// var usdAmount = (egpAmount/60).toFixed(2)
// var eurAmount = (egpAmount/65).toFixed(2)
// console.log(`${egpAmount} EGP = \$${usdAmount},€${eurAmount}`)

//Q3
// var num = prompt("Enter number")
// // Trinary op
// const result = num%2 === 0 ? "even" : "odd";
// if(num%2 == 0){
//     res = "even"
// }
// else{
//     res = "odd"
// }
// console.log(`The num is ${res}`)

//Q4
// var hourOfDay = prompt("Enter hour of day between 0 to 23")
// if(0<=hourOfDay && hourOfDay<=11){
//     console.log("Good Morning")
// }
// else if(12<=hourOfDay && hourOfDay<=17){
//     console.log("Good afternoon")
// }else if(18<=hourOfDay && hourOfDay<=23){
//     console.log("Good night")
// }else{
//     console.log("invalid, please enter a value between 0 and 23")
// }

//Q5
// var score = prompt("please enter score")
// console.log(score>=50 ? "Pass" : "Fail" )

//Q6
// var num1 = prompt("Enter first num")
// var num2 = prompt("Enter sec num")
// var operator = prompt("Enter operator")
// switch(operator){
//     case "+":
//         console.log(Number(num1) + Number(num2));
//         break;
//     case "-":
//         console.log(num1 - num2);
//         break;
//     case "*":
//         console.log(num1 * num2);
//         break;
//     case "/":
//         console.log(num1 / num2);
//         break;
//     default:
//         console.log("Invalid operator");
// }

//Q7
// var num = prompt("Enter Number")
// for(var i = 1; i <= 10; i++){
//     console.log(`${num} x ${i} = ${num * i} \n`);
// }

//Q8
// var sum=""
// for(var i = 2; i <= 10; i+=2){
//     sum+=i;
// }
// console.log(sum)

//Q9
// var fact = 1
// for(var i = 5; i>=2; i--){
//     fact*=i;
// }
// console.log(fact)

//Q10
// var res
// for(var i = 1; (i*i)<=50; i++){
//     res = i+1
// }
// console.log(res)


//Cheated in this one
//Q11
// var num1 = prompt("Please enter num 1")
// var num2 = prompt("Please enter num 2")
// num1 = Number(num1) + Number(num2);
// num2 = num1 - num2;
// num1 -= num2;
// console.log(`After swapping: num1=${num1}, num2=${num2}`)

//Q12
// var age = prompt("Enter age");
// var ticket = prompt("Do you have a ticket? yes or no?")
// if(age>=18 || ticket =="yes"){
//     console.log(`Access granted true`)
// }
// else{
//     console.log("Access granted false")
// }

//Q13
// var num1 = prompt("Enter num1")
// var num2 = prompt("Enter num2")
// var num3 = prompt("Enter num3")
// console.log(Math.max(num1, num2, num3));

// const nums = [num1, num2, num3];
// let max = nums[0]
// for(var i = 1; i < nums.length; i++){
//     if(nums[i]>max){
//         max = nums[i];
//     }
// }
// console.log(max)


//Q14
// var hours = prompt("Enter hours worked")
// let rate = prompt("Enter hourly rate")
// var overtime = 0;
// if(hours > 40){
//     overtime = hours - 40;
// }
// var salary = (hours - overtime) * rate + overtime * rate * 1.5
// console.log(`Salary = ${salary}`)

//Q15
// let weight = prompt("Enter your weight");
// let height = prompt("Enter your height")
// let bmi = (weight / (height*height)).toFixed(2)
// let bmiRange = ""
// if(bmi<18.5){
//     bmiRange="Underweight"
// }
// else if(bmi<24.9){
//     bmiRange = "Healthy"
// }
// else{
//     bmiRange = "FAAAT"
// }
// console.log(`Your BMI is ${bmi}, and you are ${bmiRange}`)

//Q16
// let amount = Number(prompt("Enter purchase amount"))
// let tax = amount *.1
// let discount = 0
// if(amount > 100){
//     discount = amount * .05
// }
// let total = amount + tax - discount
// console.log(`Subtotal: ${amount}, Tax: ${tax}, Discount: ${discount}, Final: ${total}`)

//Q17
// let operation = prompt("Enter operation")
// let amount
// let balance = Number(prompt("Enter your balance"))
// switch(operation){
//     case("2"):
//         amount = Number(prompt("Enter amount"))
//         balance -= amount
//         console.log(`Withdrew \$${amount}, New balance: \$${balance}`);
//         break;
//     case("3"):
//     amount = prompt("Enter amount")
//     balance += amount
//     console.log(`Deposited \$${amount}, New balance: \$${balance}`)
//     break;

//     case("1"):
//     console.log(`Your balance: \$${balance}`)
//     break;
// }

//Q18
// var res=''
// for(var i=1; i<=100; i++){
//     if(i%5==0){
//         res+="FizzBuzz"
//     }else if(i%3 == 0){
//         res+="Fizz"
//     }
//     else{
//         res+=i+" "
//     }
// }
// console.log(res)

//Q19
// var res = ""
// var num = Number(prompt("Enter number to form triangle"))
// for(var i = 1; i <= num; i++){
//     for(var j=1; j<=i; j++){
//         res+="*"
//     }
//     res+="\n"
// }
// console.log(res)

//Q20
var num = prompt("Enter numb")
var sum =0
for(const char of num){
    sum+= Number(char)

}
console.log(sum)
  // *******************-- OPERATORS --*********************

      //      1. Basic Arithmetic Operators: Write a program to input two numbers and print their sum,
      // difference, product, and division result.

      //   function main() {
      //     let a = 10,
      //       b = 5;
      //     console.log("a = " + a + ", b = " + b);
      //     function calculate(a, b) {
      //       console.log("Sum = " + (a + b));
      //       console.log("Difference = " + (a - b));
      //       console.log("Product = " + a * b);
      //       console.log("Division = " + a / b);
      //     }

      //     calculate(a, b);
      //   }

      //   main()

      // ------------------------------------------------------------------------------------------------------------------------------------------

      // 2. Comparison Operators: Create a function compareNumbers(a, b) that prints which number is
      // greater or if both are equal.

      //   function compareNumbers(a, b) {

      //     if (a > b)
      //       console.log("a is greater");
      //     else if (b > a)
      //       console.log("b is greater");
      //     else
      //       console.log("Both are equal");

      //   }

      //   compareNmbers(10, 5);

      // ---------------------------------------------------------------------------------------------------------------------------------

      // 3. Logical Operators: Write a function canVote(age, hasID) that returns true only if age >= 18
      // and hasID is true.

      //    function canVote(age, hasID) {
      //      return age >= 18 && hasID;
      //    }

      //    console.log(canVote(20, true));

      // ------------------------------------------------------------------------------------------------------------------------------

      // 4. Ternary Operator: Use a ternary operator to check if a number is even or odd and print 'Even'
      // or 'Odd'.

      // let number = 10;

      // let result = (number % 2 === 0)
      //    ? "Even" : "Odd";
      // console.log(result);

      // ----------------------------------------------------------------------------------------------------------------------------------

      // *********************--ITERATIVE STATEMENTS--**************************

      //  5. For Loop - Sum of Numbers: Write a program that prints the sum of numbers from 1 to 5
      // using a for loop.

      //   let sum = 0;

      // for (let i = 1; i <= 5; i++) {
      //   sum = sum + i ;

      // }
      //   console.log(sum);

      // -----------------------------------------------------------------------------------------------------------------

      //  6. While Loop - Countdown: Write a while loop that prints numbers from 5 down to 1.

      //  let i = 5;
      //   while (i >= 1){
      //     console.log(i);
      //     i--;
      //   }

      // ---------------------------------------------------------------------------------------------------------------------------

      // 7. For...of Loop - Print Items: Given const colors = ['red', 'green', 'blue'], print each color using a
      // for...of loop.

      //       const colors = ['red', 'green', 'blue'];
      //       for (color of colors){
      //         console.log(color);
      //       }

      // ---------------------------------------------------------------------------------------------------------------------------

      //  8. For...in Loop - Print Object: Given const car = { brand: 'Toyota', model: 'Innova', year: 2020 },
      // print all keys and their values.

      // let car = { brand: 'Toyota', model: 'Innova', year: 2020 };

      // for (let key in car){
      //   console.log(car);
      // }

      // --------------------------------------------------------------------------------------------------------------

      //  9. Multiplication Table: Take a number (say 3) and print its multiplication table (3 × 1 to 3 × 10)
      // using a loop.

      // for (let i = 1; i <= 10; i++) {
      //   // console.log(`3 × ${i} = ${3 * i}`);
      //   console.log(`3 *${i} = ${3 * i}`);
      // }
      // ---------------------------------------------------------------------------------------------------------------------------

      //  10. Sum of Odd Numbers: Write a program to calculate the sum of all odd numbers from 1 to
      // 10

      // even numbers are those which are divisible by 2 and odd numbers are those which are not divisible by 2. So, we can use the modulus operator (%) to check if a number is odd or even. If a number is odd, it will give a remainder of 1 when divided by 2.
      // let sum = 0;
      // for (i = 1; i <= 10; i++) {
      //   if (i % 2 == 1) {
      //     sum = sum + i;
      //   }
      // }
      // console.log(sum);

      // ------------------------------------------------------------------------------------------------------------------------------------------

      //  ****************--CONTROL STATEMENTS (If, Else, Switch)--***************

      // 11. If...Else - Positive or Negative: Write a program that checks if a number is positive,
      // negative, or zero.

      // let number = -5;
      // if (number > 0) {
      //   console.log("positive");
      // } else if (number < 0) {
      //   console.log("negative");
      // } else {
      //   console.log("zero");
      // }

      // -------------------------------------------------------------------------------------------

      // 12. If...Else If - Student Grade: Write a program that prints a student's grade based on marks:
      // A, B, C, or Fail.

      // let marks = 75;
      // if(marks >=90){
      //   console.log("grade A");
      // }
      // else if (marks >=70){
      //   console.log("grade B");
      // }
      // else if (marks >= 50){;
      // console.log("grade c");
      // }
      // else {
      //   console.log("fail");
      //       // }

      // ----------------------------------------------------------------------------------------------------

      // 13. Switch - Days of the Week: Write a switch statement that prints the weekday name based
      // on a number (1 = Monday, 2 = Tuesday, etc.).

      // let day = 6;
      // switch (day) {
      //   case 1:
      //     console.log(monday);
      //     break;

      //   case 2:
      //     console.log(tuesday);
      //     break;

      //   case 3:
      //     console.log(wednesday);
      //     break;

      //   case 4:
      //     console.log(thursday);
      //     break;

      //   case 5:
      //     console.log("friday");
      //     break;

      //   case 6:
      //     console.log("saturday");
      //     break;

      //   default:
      //     console.log("invaild day");
      // }

      // --------------------------------------------------------------------------------------

      //14.if leap year : write a program to check if a given year is a leap year or not.

      //       let year = 2026
      //       if (year % 4 === 0 ){
      //         console.log("leap year");
      //       }
      //       else{
      //         console.log("not a Leap Year");

      //       }
      // -------------------------------------------------------------------------------------------------

      // **************--STRINGS & ARRAYS (4 Questions)--************

      //  15. String to Uppercase: Given 'hello world', print it in uppercase using toUpperCase().

      // let string = "Hello world";
      // console.log(string.toUpperCase());

      // --------------------------------------------------------------------------------------------

      //  16. Extract Part of a String: Use slice() to extract 'Script' from 'JavaScript' and print it.

      // ------------------------------------------------------------------------------------------------
      //  17. Array Methods (Push & Pop): Create an array [5, 10, 15]. Use push() to add 20, pop() to
      // remove the last element, and print after each operation.

      // let array = [5, 10, 15];
      // console.log(array);

      // array.push(20);
      // console.log(array);
      // array.pop();
      // console.log(array);

      // ----------------------------------------------------------------------------------------------------

      //  18. Manual Array Sum (Without length): Given an array [2, 4, 6, 8, 10], find the total sum using
      // a for loop (without using .length).

      // let array = [2, 4, 6, 8, 10];
      // let sum =0;
      // for (let i = 0; i < 5; i++){
      //   sum = sum + array[i];
      // }
      // console.log(sum);

      // ------------------------------------------------------------------------------------------

      //        ***************--CALLBACK & SET TIMEOUT (2 Questions)--****************

      // 1 19. Simple Callback: Write a function greet(callback) that prints 'Hello' and then calls callback()
      // to print 'World'.

    //    function greet(callback){
    //     console.log("Hello");
    //     callback();
    //    }

    //    function printword(){
    //     console.log("World");
    //    }
    //    greet(printword);

    //   // -------------------------------------------------------------------------------------------------------

      // 2 20. setTimeout Example: Use setTimeout() to print 'Welcome to JavaScript' after 3 seconds

      // setTimeout(function(){
      //   console.log("welcome to javascript");
      // }
      //  ,3000);

      // ---------------------------------------------------------------------------------------

      // **************--JAVASCRIPT PRATICE QUESTIONS(Intern Level)--****************

      // Q1. Greeting Function Create a function that takes a person’s name and prints a welcome
      // message.

      //  function greet(name){
      //  console.log("welcome "+ name);
      // }

      //  greet("jahanvi");

      // --------------------------------------------------------------------------------------------------

      // Q2. Add Two Numbers Write a function expression that takes two numbers and returns their sum.

      // let add = function (a, b) {
      //   return a + b;
      // };
      // console.log(add(2, 8));

      // ----------------------------------------------------------------------------------------------------------

      // Q3. Square of a Number Write an arrow function that returns the square of a given number.

      // const square =(num)=> num * num;
      // console.log(square(5));

      // ------------------------------------------------------------------------------------------------

      // Q4. Even or Odd Write a function that checks if a number is even or odd and prints the result.

      // function checkEvenOdd (num){
      //   if(num % 2 === 0){
      //     console.log("Even");

      //   }else{
      //     console.log("odd");
      //   }
      // }

      // checkEvenOdd(5);
      // -----------------------------------------------------------------------------------------------

      // Q5. Find Maximum Write an arrow function that takes two numbers and returns the larger one.

      // const findMax = (num1, num2) => {
      //   return num1 > num2 ? num1 : num2;
      // };
      // console.log(findMax(10, 20));

      // --------------------------------------------------------------------------------------------

      // Q6. Voting Eligibility Write a program that checks if a person’s age is 18 or above and prints if they
      // can vote.

      // let age = 20;
      // if(age>= 18){
      //   console.log("you can vote");
      // }
      // else{
      //   console.log("you can't vote");
      // }

      // ---------------------------------------------------------------------------------------------

      // Q7. Positive or Negative Write a program that checks if a number is positive or negative and prints
      // the result.

      // let num = 5;

      // if (num > 0) {
      //   console.log("positive");
      // } else if (num < 0) {
      //   consoe.log("negative");
      // } else {
      //   console.log("zero");
      // }

      // ---------------------------------------------------------------------------------------------------

      // Q8. Grade Calculator Write a program that prints grades based on marks: - 90+ → A - 75–89 → B -
      // 50–74 → C - Below 50 → Fail.

      // let marks = 82;

      // if (marks >= 90) {
      //   console.log("grade A");
      // } else if (marks >= 75) {
      //   console.log("grade b");
      // } else if (marks >= 50) {
      //   console.log("grade c");
      // } else {
      //   console.log("fail");
      // }

      // ---------------------------------------------------------------------------------------------

      // Q9. Login System Write a function that checks if username = "admin" and password = "1234". If
      // correct → print "Login Successful", otherwise "Invalid credentials".

      // function login(username, password) {
      //   if ((username === "admin", password === "1234")) {
      //     console.log("login successful");
      //   } else {
      //     console.log("invaild credentials");
      //   }
      // }
      // login("user", 1234);

      // --------------------------------------------------------------------------------------------------

      // Q10. Day of the Week Write an arrow function that takes a number (1–7) and returns the day name
      // (1 = Monday, … 7 = Sunday)
      //   console.log("hi");
      //   const getday = (num) => {
      //     if (num === 1) return "monday";
      //     else if (num === 2) return "tuesday";
      //     else if (num === 3) return "wedneday";
      //     else if (num === 4) return "thursday";
      //     else if (num === 5) return "friday";
      //     else if (num === 6) return "satuday";
      //     else return "invalid day";
      //   };

      // console.log(getday(1));
      // ------------------------------------------------------------------------------------------
    </script>
  </body>
</html>

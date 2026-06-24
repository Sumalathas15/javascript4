//var employeeName="Sumalatha";
//console.log(employeeName);

//let employeeAge=22;
//console.log(employeeAge);

//const companyName="Stackly";
//console.log(companyName);

//var employeeName="Sumalatha";
//let employeeAge=22;
//const companyName="Stackly";
//console.log(employeeName);
//console.log(employeeAge);
//console.log(companyName);


//alert("Welcome to Employee Portal")

//let taskCompleted=confirm("Have you completed the today's task?");
//console.log(taskCompleted);

//let employeeName=prompt("Enter your name");
//console.log(employeeName);

//let employeeName=prompt("Enter your name");
//document.writeln("Welcome"+employeeName);

//console.warn("Task submitted successfully");

//console.warn("Task submitted failed");

//let employeeAge=22;
//console.log("Before Promotion",employeeAge);
//employeeAge=23;
//console.log("After Promotion",employeeAge);

//day2

// // Task 1

// let name = "Naveen";
// let id = "EMP101";
// let department = "Development";
// let salary = 50000;
// let permanent = true;

// console.log("Employee Details");
// console.log("Name : " + name);
// console.log("ID : " + id);
// console.log("Department : " + department);
// console.log("Salary : " + salary);
// console.log("Permanent : " + permanent);


// // Task 2

// let skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

// console.log("First Skill : " + skills[0]);
// console.log("Third Skill : " + skills[2]);
// console.log("Last Skill : " + skills[skills.length - 1]);
// console.log("Total Skills : " + skills.length);


// // Task 3

// let company = {
//     companyName: "Stackly IT",
//     location: "Coimbatore",
//     employees: 100,
//     technologies: ["HTML", "CSS", "JavaScript", "React"]
// };

// console.log("Company Name : " + company.companyName);
// console.log("Location : " + company.location);
// console.log("Second Technology : " + company.technologies[1]);
// console.log("Total Technologies : " + company.technologies.length);


// // Task 4

// let basicSalary = 30000;
// let bonus = 5000;

// let totalSalary = basicSalary + bonus;
// let tax = totalSalary * 10 / 100;
// let finalSalary = totalSalary - tax;

// console.log("Total Salary : " + totalSalary);
// console.log("Tax : " + tax);
// console.log("Final Salary : " + finalSalary);


// // Task 5

// let attendance = 92;

// let result = attendance >= 75 ? "Eligible for Exam" : "Not Eligible";

// console.log(result);


// // Task 6

// let username = "admin";
// let password = "12345";

// if (username == "admin" && password == "12345") {
//     console.log("Login Successful");
// } else {
//     console.log("Invalid Credentials");
// }


// // Task 7

// let productName = "Laptop";
// let productPrice = 45000;
// let quantity = 2;

// let total = productPrice * quantity;

// console.log("Product : " + productName);
// console.log("Price : " + productPrice);
// console.log("Quantity : " + quantity);
// console.log("Total : " + total);


// // Task 8

// let visitors = 100;

// console.log(++visitors);
// console.log(visitors++);
// console.log(--visitors);
// console.log(visitors--);


// // Task 9

// console.log(10 == "10");
// console.log(10 === "10");
// console.log(20 != "20");
// console.log(20 !== "20");
// console.log(5 < 10);
// console.log(15 >= 20);
// console.log(100 <= 100);


// // Task 10

// let empName = prompt("Enter Employee Name");
// let empAge = prompt("Enter Employee Age");

// let join = confirm("Do you want to join our company?");

// if (join) {
//     alert("Welcome " + empName);
// } else {
//     alert("Thank You");
// }


// let employee = {
//     name: "Naveen",
//     id: "EMP101",
//     department: "Development",
//     experience: 3,
//     salary: 50000
// };

// let skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

// let company = {
//     companyName: "Stackly IT",
//     location: "Coimbatore"
// };

// let username = "admin";
// let password = "12345";

// let loginStatus = (username == "admin" && password == "12345") ? "Success" : "Failed";

// let attendance = 92;
// let examStatus = attendance >= 75 ? "Eligible" : "Not Eligible";

// let bonus = 5000;
// let finalSalary = employee.salary + bonus;

// let join = confirm("Do you want to join our company?");

// if (join) {
//     alert("Welcome " + employee.name);
// } else {
//     alert("Thank You");
// }

// console.log("==============================");
// console.log("      EMPLOYEE PORTAL");
// console.log("==============================");
// console.log("Employee Name : " + employee.name);
// console.log("Employee ID   : " + employee.id);
// console.log("Department    : " + employee.department);
// console.log("Experience    : " + employee.experience + " Years");
// console.log("Salary        : ₹" + employee.salary);
// console.log("Bonus         : ₹" + bonus);
// console.log("Final Salary  : ₹" + finalSalary);
// console.log("Skills        : " + skills.join(", "));
// console.log("Attendance    : " + attendance + "%");
// console.log("Exam Status   : " + examStatus);
// console.log("Login Status  : " + loginStatus);
// console.log("Company       : " + company.companyName);
// console.log("Location      : " + company.location);
// console.log("==============================");

//bonus task

// let product = "Laptop";
// let price = 45000;
// let quantity = 2;

// let total = price * quantity;
// let gst = total * 18 / 100;
// let finalBill = total + gst;

// let customer = prompt("Enter Customer Name");
// let confirmOrder = confirm("Do you want to place the order?");

// let orderStatus = confirmOrder ? "Order Confirmed" : "Order Cancelled";

// alert("Thank You " + customer);

// console.log("==========================");
// console.log(" SHOPPING BILL GENERATOR ");
// console.log("==========================");
// console.log("Customer : " + customer);
// console.log("Product  : " + product);
// console.log("Price    : " + price);
// console.log("Quantity : " + quantity);
// console.log("Total    : " + total);
// console.log("GST      : " + gst);
// console.log("Final Bill : " + finalBill);
// console.log("Status   : " + orderStatus);
// console.log("==========================");



// Task 1: Employee Information System

// let name = prompt("Enter Employee Name");
// let age = prompt("Enter Employee Age");
// let department = prompt("Enter Employee Department");
// let salary = Number(prompt("Enter Employee Salary"));

// let employee = {
//     name: name,
//     age: age,
//     department: department,
//     salary: salary
// };

// console.log(employee);

// if (salary > 30000) {
//     console.log("Eligible for Bonus");
// } else {
//     console.log("Not Eligible");
// }


// // Task 2: Supermarket Billing

// let productName = prompt("Enter Product Name");
// let productPrice = Number(prompt("Enter Product Price"));
// let quantity = Number(prompt("Enter Quantity"));

// let totalBill = productPrice * quantity;

// if (totalBill > 5000) {
//     totalBill = totalBill - (totalBill * 10 / 100);
// }

// console.log("Final Amount: " + totalBill);


// // Task 3: Student Result Portal

// let studentName = prompt("Enter Student Name");
// let marks = Number(prompt("Enter Marks"));

// if (marks >= 90) {
//     console.log("Grade A");
// } else if (marks >= 75) {
//     console.log("Grade B");
// } else if (marks >= 50) {
//     console.log("Grade C");
// } else {
//     console.log("Fail");
// }


// // Task 4: Bank ATM Eligibility

// let userName = prompt("Enter User Name");
// let balance = Number(prompt("Enter Account Balance"));
// let withdrawal = Number(prompt("Enter Withdrawal Amount"));

// if (withdrawal <= balance) {
//     console.log("Transaction Successful");
// } else {
//     console.log("Insufficient Balance");
// }


// // Task 5: Login Validation

// let username = "admin";
// let password = "12345";

// let enteredUsername = prompt("Enter Username");
// let enteredPassword = prompt("Enter Password");

// if (enteredUsername === username && enteredPassword === password) {
//     console.log("Login Successful");
// } else {
//     console.log("Invalid Username or Password");
// }


// // Task 6: Online Food Order

// let foods = [
//     "Pizza",
//     "Burger",
//     "Pasta",
//     "Biryani",
//     "Dosa",
//     "Idli",
//     "Noodles",
//     "Sandwich"
// ];

// console.log("First Item:", foods[0]);
// console.log("Last Item:", foods[foods.length - 1]);
// console.log("Total Items:", foods.length);

// for (let item of foods) {
//     console.log(item);
// }


// // Task 7: Company Employee Directory

// let employeeDetails = {
//     name: "Naveen",
//     age: 25,
//     department: "IT",
//     salary: 40000,
//     experience: 3
// };

// for (let key in employeeDetails) {
//     console.log(key + " : " + employeeDetails[key]);
// }


// // Task 8: Traffic Signal System

// let signal = prompt("Enter Signal Color");

// switch (signal.toLowerCase()) {
//     case "red":
//         console.log("Stop");
//         break;
//     case "yellow":
//         console.log("Ready");
//         break;
//     case "green":
//         console.log("Go");
//         break;
//     default:
//         console.log("Invalid Signal");
// }


// // Task 9: Age Category Checker

// let userAge = Number(prompt("Enter Age"));

// if (userAge >= 0 && userAge <= 12) {
//     console.log("Child");
// } else if (userAge >= 13 && userAge <= 19) {
//     console.log("Teenager");
// } else if (userAge >= 20 && userAge <= 59) {
//     console.log("Adult");
// } else {
//     console.log("Senior Citizen");
// }


// Task 10: Employee Attendance

// let employeeName = prompt("Enter Employee Name");
// let attendance = prompt("Enter Attendance");

// console.log("Welcome " + employeeName);

// attendance.toLowerCase() === "present"
//     ? console.log("Attendance: Present")
//     : console.log("Attendance: Absent");


//Day 4

// Task 1: Employee Management System

// let employees = [
//     {
//         name: "Naveen",
//         id: 101,
//         salary: 30000
//     },
//     {
//         name: "John",
//         id: 102,
//         salary: 60000
//     }
// ];

// for(let emp of employees){
//     console.log("Name:", emp.name);
//     console.log("ID:", emp.id);
//     console.log("Salary:", emp.salary);

//     if(emp.salary > 30000){
//         console.log("Employee Eligible For Bonus");
//     }else{
//         console.log("Employee Not Eligible For Bonus");
//     }
// }


// // Task 2: Student Result Portal

// let m1 = 95;
// let m2 = 88;
// let m3 = 90;

// let total = m1 + m2 + m3;
// let percentage = total / 3;

// console.log("Total:", total);
// console.log("Percentage:", percentage);

// if(percentage >= 90){
//     console.log("Grade A+");
// }
// else if(percentage >= 80){
//     console.log("Grade A");
// }
// else if(percentage >= 70){
//     console.log("Grade B");
// }
// else if(percentage >= 60){
//     console.log("Grade C");
// }
// else{
//     console.log("Fail");
// }


// // Task 3: E-Commerce Cart

// let products = [
//     {name:"Laptop", price:50000},
//     {name:"Mouse", price:1000},
//     {name:"Keyboard", price:2000}
// ];

// function calculateBill(){
//     let totalBill = 0;

//     for(let product of products){
//         totalBill += product.price;
//     }

//     console.log("Total Bill:", totalBill);

//     if(totalBill > 5000){
//         let discount = totalBill * 0.10;
//         let finalBill = totalBill - discount;

//         console.log("Discount:", discount);
//         console.log("Final Bill:", finalBill);
//     }
// }

// calculateBill();


// // Task 4: Login Authentication

// let username = "admin";
// let password = "12345";

// let loginResult =
// (username === "admin" && password === "12345")
// ? "Login Success"
// : "Invalid Credentials";

// console.log(loginResult);


// // Task 5: Traffic Signal System

// let signal = "Green";

// switch(signal){
//     case "Red":
//         console.log("Stop");
//         break;

//     case "Yellow":
//         console.log("Ready");
//         break;

//     case "Green":
//         console.log("Go");
//         break;

//     default:
//         console.log("Invalid Signal");
// }


// // Task 6: ATM Withdrawal System

// let balance = 10000;
// let withdrawAmount = 3000;

// if(withdrawAmount <= balance){
//     balance -= withdrawAmount;
//     console.log("Withdrawal Successful");
//     console.log("Remaining Balance:", balance);
// }
// else{
//     console.log("Insufficient Balance");
// }


// // Task 7: Online Food Order

// function delivered(){
//     console.log("Food Delivered");
// }

// function preparing(callback){
//     console.log("Food Preparing");
//     callback();
// }

// function orderPlaced(callback){
//     console.log("Order Received");
//     callback(delivered);
// }

// orderPlaced(preparing);


// // Task 8: Cashback Generator

// function* cashbackGenerator(){
//     yield "10% Cashback";
//     yield "20% Cashback";
//     yield "50% Cashback";
//     yield "Better Luck Next Time";
// }

// let offer = cashbackGenerator();

// console.log(offer.next().value);
// console.log(offer.next().value);
// console.log(offer.next().value);
// console.log(offer.next().value);


// // Task 9: Hospital Patient Check

// let age = 25;
// let weight = 60;

// if(age > 18){
//     if(weight > 50){
//         console.log("Eligible For Treatment");
//     }
//     else{
//         console.log("Not Eligible");
//     }
// }
// else{
//     console.log("Not Eligible");
// }


// // Task 10: Mini Employee Portal

// let employeeList = [
//     {id:101,name:"Naveen",salary:30000},
//     {id:102,name:"John",salary:60000}
// ];

// function addEmployee(id,name,salary){
//     employeeList.push({id,name,salary});
// }

// function viewEmployees(){
//     for(let emp of employeeList){
//         console.log(emp);
//     }
// }

// function calculateBonus(){
//     for(let emp of employeeList){
//         if(emp.salary > 30000){
//             console.log(emp.name + " Eligible For Bonus");
//         }else{
//             console.log(emp.name + " Not Eligible For Bonus");
//         }
//     }
// }

// function searchEmployee(id){
//     let emp = employeeList.find(e => e.id === id);
//     console.log(emp);
// }

// function deleteEmployee(id){
//     employeeList = employeeList.filter(e => e.id !== id);
// }

// function totalEmployees(){
//     console.log("Total Employees:", employeeList.length);
// }

// addEmployee(103,"Rahul",45000);
// viewEmployees();
// calculateBonus();
// searchEmployee(102);
// deleteEmployee(101);
// totalEmployees();

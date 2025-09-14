//                                ASSIGNMENT NO 5
//                                  Question # 1
var num1 = 3;
var num2 = 5;
var sum = num1 + num2;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br   /><br>");
//                                  Question # 2
var num1 = 10;
var num2 = 3;

// part 2: subtraction
var subtraction = num1 - num2;
document.write("The difference of " + num1 + " and " + num2 + " is " + subtraction + "<br>");

// part 3:  multiplication
var multiplication = num1 * num2;
document.write("The product of " + num1 + " and " + num2 + " is " + multiplication + "<br>");

// part 4: division
var division = num1 / num2;
document.write("The quotient of " + num1 + " and " + num2 + " is " + division + "<br>");

// part 5: modulus
var modulus = num1 % num2;
document.write("The remainder of " + num1 + " divided by " + num2 + " is " + modulus + "<br><br>");
//                            Quetion # 3
// a.  variable
var myVar;
// b.  value of variable in browser
document.write("Value after variable declaration is " + myVar + "<br>");
// c. Initialize the variable with some number
myVar = 5;
// d.  value
document.write("Initial value: " + myVar + "<br>");
// e. Increment the variable
myVar++;
// f.  value after increment
document.write("Value after increment is: " + myVar + "<br>");
// g. Add 7 to the variable
myVar = myVar + 7;
// h. value after addition
document.write("Value after addition is: " + myVar + "<br>");
// i. Decrement the variable
myVar--;
// j.value after decrement
document.write("Value after decrement is: " + myVar + "<br>");
// k.  remainder after dividing by 3
var remainder = myVar % 3;
// l. Output remainder
document.write("The remainder is: " + remainder + "<br><br>");
//                 Question # 4
// Ticket price
var ticketPrice = 600;
// cost of 5 tickets
var totalCost = ticketPrice * 5;
document.write("The cost of buying 5 tickets to a movie is " + totalCost + " PKR"+"<br><br>");
//               Question # 5
let num=  1;
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   >")
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   >")
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   >")
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   >")
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   >")
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   >")
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   >")
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   >")
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   >")
document.write(`4 X ${num}=${4*num}`)
num++
document.write("<br/   ><br>")
//                       Question no 6 
var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F<br>");
var fahrenTemp = 70;
var celsiusTemp = (fahrenTemp - 32) * 5/9;
document.write(fahrenTemp + "°F is " + celsiusTemp + "°C"+"<br><br>");
//                       Question no 7
var priceItem1 = 650
var priceItem2 = 100;
var qtyItem1 = 3;
var qtyItem2 = 7;
var shippingCharges = 100;
var totalCost = (priceItem1 * qtyItem1) + (priceItem2 * qtyItem2) + shippingCharges;
document.write("<h1><b>Shopping Cart</b></h1>");
document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + qtyItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + qtyItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("<b>Total cost of your order is " + totalCost + "</br><br>");
//                    Question no 8
var totalMarks = 500;
var marksObtained = 380;
var percentage = (marksObtained / totalMarks) * 100;
document.write("<h1><b>Marks Sheet</b></h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%");
//                 Question no 9
var dollarToPkr = 104.80;
var riyalToPkr = 28;
var totalPkr = (10 * dollarToPkr) + (25 * riyalToPkr);
document.write("<h1><b>Currency in PKR</b></h1>");
document.write("Total Currency in PKR: " + totalPkr);
//               Question no 10
var number = 10;
var result = ((number + 5) * 10) / 2;
document.write("Initial number: " + number + "<br>");
document.write("Result after calculation: " + result + "<br>");
document.write("This is the final answer.");
//             Question no 11
var currentYear = 2025;
var birthYear = 2009;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.write("<h1><b>Age Calculator</b></h1>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("They are either " + age1 + " or " + age2 + " years old.");
//            Question no 12
var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("<h1><b>The Geometrizer</b></h1>");
document.write("Radius of circle is: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area);
//           Question no 13
var favoriteSnack = "Chocolate Chip Cookies";
var currentAge = 15;
var maxAge = 65;
var perDay = 3;
var totalNeeded = (maxAge - currentAge) * 365 * perDay;
document.write("<h1><b>The Lifetime Supply Calculator</b></h1>");
document.write("Favourite Snack: " + favoriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + perDay + "<br>");
document.write("You will need " + totalNeeded + " " + favoriteSnack +
               " to last you until the ripe old age of " + maxAge);

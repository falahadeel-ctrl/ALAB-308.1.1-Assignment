// Task 2

const trip = 1500;
const avg_cost = 3;
const budget = 175;

let avg1 = 30;
let avg2 = 28;
let avg3 = 23;

let speed1 = 55;
let speed2 = 60;
let speed3 = 75;

// How many gallons of fuel will you need for the entire trip?

let req_gallons1 = trip / avg1;
let req_gallons2 = trip / avg2;
let req_gallons3 = trip / avg3;

console.log(`the required amount of gallons when traveling at ${speed1} mph is $${req_gallons1}`);
console.log(`the required amount of gallons when traveling at ${speed2} mph is $${req_gallons2}`);
console.log(`the required amount of gallons when traveling at ${speed3} mph is $${req_gallons3}`);

// Will your budget be enough to cover the fuel expense?
let require_budget1 = (avg_cost * req_gallons1) <= budget;
let require_budget2 = (avg_cost * req_gallons2) <= budget;
let require_budget3 = (avg_cost * req_gallons3) <= budget;

console.log(`for travelling at a speed of ${speed1} mph with a budget of $${budget} is enough: ${require_budget1}`);
console.log(`for travelling at a speed of ${speed2} mph with a budget of $${budget} is enough: ${require_budget2}`);
console.log(`for travelling at a speed of ${speed3} mph with a budget of $${budget} is enough: ${require_budget3}`);
// How long will the trip take, in hours?
let hours1 = trip / speed1;
let hours2 = trip / speed2;
let hours3 = trip / speed3;

console.log(`if travelling at a speed of ${speed1} mph you will reach your destination in ${hours1} hours`);
console.log(`if travelling at a speed of ${speed2} mph you will reach your destination in ${hours2} hours`);
console.log(`if travelling at a speed of ${speed3} mph you will reach your destination in ${hours3} hours`);

console.log(`hence according to the calculations traveling at a speed of ${speed2} mph makes most sense`)
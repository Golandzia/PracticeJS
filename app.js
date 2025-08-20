//1 ex

let perHourPay = 80;
let workHoursPerDay = 5;
let workDays = 5;

let needToWork = 40;
let needDaysForWork= needToWork/workHoursPerDay;
console.log(needDaysForWork>8);

console.log('Это будет стоить: ' + perHourPay*needDaysForWork);
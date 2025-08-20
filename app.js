let projectName = "Сайт магазина";
let author = "Иван";
let price = 2000;
const template1 = `${author} заказал ${projectName} стоимостью ${price} $`;
console.log(template1);

const template2 = `
Заказ: ${projectName}
Заказчик: ${author}
Цена: ${price} $`
console.log(template2);
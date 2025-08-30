'use strict'
// Minimum
// 1

let a = 0.1;
let b = 0.2;
let rez = (a *10 + b *10) / 10;
console.log(rez);

// 2
let x = "1";
let y = 2;
let rez_2 = +"1" + 2;
console.log (rez_2);

// 3

let fleshkaGb = prompt("Флешка на скільки Гб?");
let rez_3 = Math.floor(fleshkaGb * 1024 / 820);
alert('Ти можеш завантажити ' + rez_3 + ' файлів.');

// Norma
// 1

let money = +prompt('Скільки у тебе є грошей на солоденьке?');
let priceChocolate = +prompt('Скільки коштує 1 шоколадка?');
let quantityChocolate = parseInt(money / priceChocolate);
alert('Тобі вистачить лише на ' + quantityChocolate + ' шоколадки');
let change = (money - (priceChocolate * quantityChocolate)).toFixed(2);
alert('У тебе залишилося ' + change + ' грошей');

// 2

let numb = prompt('Напиши будь-яке тризначне число');
let numbOne = numb % 10;
let intervalResult = Math.floor(numb / 10);
let numbTwo = intervalResult % 10;
let numbTree = Math.floor(intervalResult / 10);
let reversedNumb = '' + numbOne + numbTwo + numbTree;
alert("Ваше число задом наперед: " + reversedNumb);

// Maximum
// 1 

let deposit = +prompt ('Введи суму, яку ти хочеш покласти на депозит');
let percentFirstMonth = (deposit * 0.05 * 30) / 365;
let percentSecondMonth = ((deposit + percentFirstMonth) * 0.05 * 31) / 365;
let totalPercent = (percentFirstMonth + percentSecondMonth).toFixed(2);
alert('Ти можеш заробити ' + totalPercent + ' грн. Тобі це точно потрібно?')
console.log(percentFirstMonth);
console.log(percentSecondMonth);

// 2


/*Що повернуть вирази:
2 && 0 && 3       АБО поверне 0   

2 || 0 || 3       І поверне 2

2 && 0 || 3       поверне 3 */
console.log(2 && 0 && 3);
console.log(2 || 0 || 3);
console.log(2 && 0 || 3);
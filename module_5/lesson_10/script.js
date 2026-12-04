/**
 * -------------------------------------
 */
// const allCars = [
//   { make: "Honda", model: "CR-V", type: "suv", amount: 14, price: 24045, onSale: true},
//   { make: "Honda", model: "Accord", type: "sedan", amount: 2, price: 22455, onSale: true },
//   { make: "Mazda", model: "Mazda 6", type: "sedan", amount: 8, price: 24195, onSale: false },
//   { make: "Mazda", model: "CX-9", type: "suv", amount: 7, price: 31520, onSale: true },
//   { make: "Toyota", model: "4Runner", type: "suv", amount: 19, price: 34210, onSale: false },
//   { make: "Toyota", model: "Sequoia", type: "suv", amount: 16, price: 45560, onSale: false },
//   { make: "Toyota", model: "Tacoma", type: "truck", amount: 4, price: 24320, onSale: true },
//   { make: "Ford", model: "F-150", type: "truck", amount: 11, price: 27110, onSale: true },
//   { make: "Ford", model: "Fusion", type: "sedan", amount: 13, price: 22120, onSale: true },
//   { make: "Ford", model: "Explorer", type: "suv", amount: 6, price: 31660, onSale: false }
// ];


/**
 * Нехай функція getModelsOnSale повертає масив моделей автомобілів,
 * але тільки тих, які зараз на розпродажі.
 */


// function getModelsOnSale(array) {
//     return array
//         .filter(item => item.onSale)
//         .map(item => item.model);
// }

// console.log(getModelsOnSale(allCars));











/**
 * Нехай функція getSortedCarsOnSale повертає масив автомобілів
 * на розпродажі (Властивість onSale), відсортованих за зростанням ціни.
 */


// const getSortedCarsOnSale = (array) => {
//     return array
//         .filter(item => item.onSale)
//         .toSorted((x, y) => x.price - y.price)
//         .map(item => item.model)
// }

// console.table(getSortedCarsOnSale(allCars));







// Створи функцію savePassword(password), яка приймає пароль
// та повертає внутрішню функцію.
//
// Внутрішня функція повинна приймати аргумент input
// і перевіряти, чи збігається він зі збереженим паролем.
//
// Якщо паролі збігаються — повернути true,
// якщо ні — повернути false.
//
// Використай замикання (Closure).

// Приклад використання:
// const checkPassword = savePassword("qwerty");

// console.log(checkPassword("qwerty")); // true
// console.log(checkPassword("12345"));  // false

// const savePassword = (password) =>{
//   return (input) => {
//     if (input === password) {
//       return true
//     } else {
//       return false
//     }
//   }
// }
// const savePassword = (password) => { // const password = qwerty
//   return (input) => {
//     if (input === password) {
//       return true
//     } else {
//       return false
//     }
//   }
// }

// const checkPassword = savePassword("qwerty");

// console.log(checkPassword);

// const password = "qwerty"
// (input) => { input = 12345
//     if (input === password) {
//       return true
//     } else {
//       return false
//     }
//   }

// console.log(checkPassword("qwerty")); // true
// console.log(checkPassword("12345"));  // false












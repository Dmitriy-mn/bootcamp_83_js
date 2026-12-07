/**
 * ----------------------------------------
 */
// Наше завдання написати програмне забезпечення для автомобіля, а саме натискання кнопки набору та зниження швидкості в системі круїз контролю.
// Створити об'єкт cruiseControl з методами accelerate та decrease, властивостями speed та brand.


// const cruiseControl = {
//     speed: 0,
//     brand: "Audi",
//     accelerate() {
//         this.speed += 10;
//         console.log(`Автомобіль ${this.brand} прискорюється. Швидкість ${this.speed}`);
//     },
//     decrease() {
//         if(this.speed <= 0) {
//             console.log("Авто зупинилось");
//             return;
//         }

//         this.speed -= 10;
//         console.log(`Автомобіль ${this.brand} гальмує. Швидкість ${this.speed}`);
//     }
// }

// cruiseControl.accelerate();
// cruiseControl.accelerate();

// cruiseControl.decrease();
// cruiseControl.decrease();
// cruiseControl.decrease();

// console.log(cruiseControl);














// Потрібно створити функціонал для контролю швидкості прокатних авто.
// Створіть функцію яка буде приймати 1 параметр (максимально дозволену швидкість)
// та виводити повідомлення, чи ми рухаємось з безпечною швидкістю чи перевищуємо, функція має опрацьовувати об'єкт автомобіля як this


// const SAFE_SPEED = 60;

// const bmw = {
//     brand: "bmw",
//     speed: 40
// }

// const audi = {
//     brand: "audi",
//     speed: 80
// }

// function speedSensor(speed) {
//     // if(this.speed <= speed) {
//     //     return `Автомобіль ${this.brand} рухається з безпечною швидкістю`;
//     // }

//     // return `Автомобіль ${this.brand} перевищів швидкість`;
//     return this.speed <= speed ? 
//         `Автомобіль ${this.brand} рухається з безпечною швидкістю` : 
//         `Автомобіль ${this.brand} перевищів швидкість`;
// }

// console.log(speedSensor.call(bmw, SAFE_SPEED));
// console.log(speedSensor.call(audi, SAFE_SPEED));













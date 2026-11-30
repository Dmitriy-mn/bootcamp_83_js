// -------------------------------- 5

/**
 * Напиши скрипт, який для об'єкта user, послідовно:
 * - додає поле mood зі значенням 'happy'
 * - замінює значення hobby на 'skydiving'
 * - замінює значення premium на false
 * - виводить вміст об'єкта user у форматі ключ:значення використовуючи Object.keys() та for...of
 */

// const user = {
//   name: "Alice",
//   age: 20,
//   hobby: "html",
//   premium: true,
// };

// const user2 = {
//     name: "Petya",
//     age: 30,
//     hobby: "css",
//     premium: true
// }

// user.mood = "happy";
// user.hobby = "skydiving";
// user.premium = false;

// const keys = Object.keys(user);

// for(const key of keys) {
//     console.log(`${key}: ${user[key]}`);
// }


// function foo(obj) { // const obj = user // http://my-pc/1
//     obj.mood = "happy";
//     obj.hobby = "skydiving";
//     obj.premium = false;

//     const keys = Object.keys(obj);

//     for(const key of keys) {
//         console.log(`${key}: ${obj[key]}`); // {name: alice}.
//     }  
// }

// foo(user);
// // foo(user2);

// console.log(user);







/**
 * У нас є об'єкт, де зберігаються зарплати нашої команди. Напишіть код для
 * підсумовування всіх зарплат і збережіть результат у змінній sum.
 * Повинно вийти 390. Якщо об'єкт salaries порожній, то результат має бути 0.
 */


// const salaries = {
//     alice: 130,
//     petya: 100,
//     yura: 160
// }

// function summa(obj) {
//     let sum = 0;
//     const values = Object.values(obj);
    
//     for(const value of values) {
//         sum += value;
//     }
//     return sum;
// }

// const res = summa(salaries);
// console.log(`Result: ${res}`);


// const obj = {
//    "Алжирський динар": 0.32823,
//    "Австралійський долар": 30.0404,
//    "Канадський долар": 31.6095,
//    "Чеська крона": 2.02,
//    "Гонконгівський долар": 5.7501
// }


// const keys = Object.keys(obj);

// for(const key of keys) {
//     console.log(`${key}: ${obj[key]}`);
// }





// //  arrayni elon qilish 
// let mevalar = ["anas","anor","banam","nok"]
// let mevalar2 = ["olma","vakado","uzum"]

// // index orqali chaqirish
// console.log("indexlar 📅");
// console.log(mevalar[2]);
// console.log(mevalar2[0]);
// //  array length
// console.log("lengthlar 📅");
// console.log(mevalar.length, ...mevalar);
// console.log(mevalar2.length, ...mevalar2);

// // massiv bo'yicha yurish
// // for loop
// console.log("forlupi 📅");
// for (let i = 0; i < mevalar.length -1; i++) {
//     console.log(mevalar[i]);
// }
// for (let i = 0; i < mevalar2.length -1; i++) {
//     console.log(mevalar2[i]);
// }
// // for ... of
// console.log("for ... of 📅");

// for (const meva of mevalar ) {
//     console.log(meva);
// }
// for (const meva of mevalar2 ) {
//     console.log(meva);
// }
// // for Each
// console.log("for each 📅");

// mevalar.forEach((meva)=>{
//     console.log(meva)
// })
// mevalar2.forEach((meva)=>{
//     console.log(meva)
// })
// pash methot
// let son = [1,2,3,4]
// console.log(...son);

// son.push(5)
// console.log(...son)
// // pop methot
// son.pop()
// console.log(...son);
// // unshift methot
// son.unshift(0)
// console.log(...son);
// // shift methot
// son.shift()
// console.log(...son);


// masalalar
// 1) [5, 10, 15, 20, 25] sonlaridan iborat massiv yarating va uni konsolga chiqaring.
let sonlar = [5, 10, 15, 20, 25]
console.log(...sonlar);

// 2) Bo‘sh massiv yarating va push() metodi yordamida unga 3 ta meva nomini qo‘shing.
let mevalar = []
mevalar.push("olma","anor","nok")
mevalar.forEach((meva)=>{
    console.log(meva)
})
// 3) ["Ali", "Vali", "Hasan", "Husan"] massivining 2-indeksidagi elementni ekranga chiqaring.
let ismlar = ["Ali", "Vali", "Hasan", "Husan"] 
console.log(ismlar[2]);
// 4) [1, 2, 3] massivining 5-indeksidagi qiymatni ekranga chiqaring.
let massiv = [1, 2, 3]
massiv.push(4,5,6)
console.log(massiv[5]);
// 5) [100, 200, 300, 400] massivining 0 va 2-indeksidagi qiymatlar yig‘indisini hisoblang.
let qoshiluvchi = [100, 200, 300, 400]
let yigindi = qoshiluvchi[0] + qoshiluvchi[2]
console.log(yigindi);
// 6) [7, 14, 21, 28] massivining uzunligini toping.
let uzunlik = [7, 14, 21, 28]
console.log(uzunlik.length);
// 7) [3, 6, 9, 12] massivining oxiriga 15 sonini qo‘shing va natijaviy massivni chiqaring.
let natijaviy = [3, 6, 9, 12]
natijaviy.push(15)
console.log(...natijaviy);
// 8) [10, 20, 30, 40] massivining oxirgi elementini pop() yordamida olib tashlang.
let olibtashla = [10, 20, 30, 40]
olibtashla.pop()
console.log(...olibtashla);
// 9) [2, 4, 6] massivining boshiga 0 ni qo‘shing.
let qosh = [2, 4, 6]
qosh.unshift(0)
console.log(...qosh);
// 10) [9, 8, 7, 6] massivining birinchi elementini shift() yordamida olib tashlang.
let birinchi = [9, 8, 7, 6]
birinchi.shift()
console.log(...birinchi);
// 11)  for sikli yordamida [1, 2, 3, 4] elementlarini kvadrat qilib konsolga chiqaring.
let kvadratlar = [1, 2, 3, 4]
for (let i= 1; i < kvadratlar.length +1; i++) {
    const yigindi = i*i
    console.log(i,"->",yigindi);
}
// 12) for...of sikli yordamida ["olma", "banan", "uzum"] elementlarini chiqaring.
let meva = ["olma", "banan", "uzum"]
for (const mev of meva) {
    console.log(mev)
}
// 13) forEach yordamida [5, 10, 15] sonlarining har birini 2 ga ko‘paytirib chiqaring.
let kopaytma = [5, 10, 15]
kopaytma.forEach((son)=>{
    const sonlar =son*2
    console.log(sonlar);
})
// 14) [1, 2, 3] massiviga boshiga 0, oxiriga 4 ni qo‘shing va yangi massivni chiqaring.   
let aralashma = [1, 2, 3]
aralashma.push(4)
aralashma.unshift(0)
console.log(...aralashma);
// 15) [2, 4, 6, 8] massivini aylantirib, faqat juft sonlarni konsolga chiqaring.
let aylanish = [2, 4, 6, 9]
for(let aylan of aylanish){
    if(aylan % 2==0){
        console.log("juft",aylan);
    }
    else{
        console.log("toq",aylan);
    }
}
// 16) [10, 15, 20, 25] massivida faqat 20 dan katta elementlarni chiqaring.
let taqqosla = [10, 15, 20, 25]
for(let raqam of taqqosla){
    if (raqam > 20 ){
        console.log("raqam katta",raqam);
    }
    else if ( raqam == 20) {
        console.log("raqam teng",raqam);
        
    }
    else{
        console.log("raqam kichik",raqam);
    }
}
// 17) [3, 6, 9, 12] massivining har bir elementini 3 ga bo‘lib, yangi massiv yarating.
let bolinuvchi = [3, 6, 9, 12]
let javob = []
for(let ish of bolinuvchi){
    let yechim = ish / 3
    javob.push(yechim)
}
console.log(javob);
// // 18) [1, 2, 3, 4, 5] massivining barcha elementlari yig‘indisini hisoblang.
// let bari = [1, 2, 3, 4, 5]
// let nol = 0
// for (let i = 1; i < bari.length +1; i++) {
//     nol = nol + bari[i]
// }
// console.log(nol);


// // 19) [1, 2, 3, 4, 5] massivini teskari tartibda chiqaruvchi kod yozing.
// let teskari = [1, 2, 3, 4, 5]
// for (let i = teskari.length; i > 0; i--){
//     console.log(i);   
// }
// // 20) Foydalanuvchi kiritgan n ta sonni massivga joylab, ularning eng kattasini toping.
// let promt = [prompt("birnecha son kiriting")]
// let promt2 = [prompt("birnecha son kiriting")]
// let promt3 = [prompt("birnecha son kiriting")]
// if ( promt > promt2 && promt > promt3){
//     console.log("eng kattasi",...promt);
// }
// else if( promt2 > promt && promt2 > promt3){
//     console.log("eng kattasi",...promt2);
// }
// else{
//     console.log("eng kattasi",...promt3);
// }




// // Array, targetNumber
// // [1,3,5,8] 8
// let numbers = [1,3,5,7,9]
// for(const number of numbers){
//     for (const el of numbers) {
//         if(number + el==8){
//             console.log("ikkalasi 8 ga teng",number,el);
//         }
//     }
//     // console.log(number);
// }
// let hello = ["hello"]
// for (const el of hello) {
//     for (const harf of el) {
//        for (const one of harf) {
//            if (el == one) {
//            console.log(el,harf);
//            }
//         }
//     }
// }
const arr = document.getElementById("array")
function countLetter(str){
    for (const el of str) {
        console.log(el);
        // arr.innerText += el
    }
}
console.log(countLetter("Hello"))
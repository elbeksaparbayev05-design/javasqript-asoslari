// // if statemant
// if (10 > 5) {
//     console.log("son 5dan katta ")
// }
// // if.else statemant
// if (10 > 5) {
//     console.log("son 5dan katta")
// }
// else{
//     console.log("son 5dan kichik")
// }
// // if ,else if .else
//     const page = document.getElementById("page")
//     let son = Math.floor(Math.random()*10)
// if( son == 0){
//     page.innerText += "son 0 ga teng"
//     console.log("son 0 ga teng")
// } else if(son > 0 ){
//     page.innerText += "son 0 dan katta"
//     page.innerText += son
//     console.log("son 0 dan katta", son)
// } else{
//     page.innerText += "son o dan kichik"
//     page.innerText += son
//     console.log("son o dan kichik",son)
// }
// // nested ichma ich yozish yoki tekshirish
// let ism = prompt("logininggizni kiriting")
// let parol = prompt("parolinggizni kiriting")
// if (ism == "elbek") {
//     if (parol =="123456") {
//         console.log("Xushkelibsiz",ism )
//     }else{
//         console.log("parolinggiz hato")
//     }
// }else{
//     console.log("ism yoki poarol hato")
// }
// let d = +prompt("1–7 son kiriting:");
// switch(d) {
//   case 1: alert("Dushanba"); break;
//   case 2: alert("Seshanba"); break;
//   case 3: alert("Chorshanba"); break;
//   case 4: alert("Payshanba"); break;
//   case 5: alert("Juma"); break;
//   case 6: alert("Shanba"); break;
//   case 7: alert("Yakshanba"); break;
//   default: alert("Noto‘g‘ri son");
// }
// let ball = Math.floor(Math.random()*100)
// let ball = "91"

// if(ball >=71){
//     if (ball >=86) {
//         console.log("sizda 4bal")
//     }
//     console.log("sizda 5ball")
// }else if(ball >=61){
//     console.log("sizda 3ball")
// }
// else{
//     console.log("siz yiqildingiz")

// }




// 1.masala
// 01.sonni 10 ga tengligini tekchirish
// let son =Math.floor(Math.random()*15)
// const page = document.getElementById("page")

// if (son == 10) {
//     page.innerText += "son 10 ga teng"    
// }
// else if (son <= 10){
//         page.innerText += "son 10 dan kichik"
//     }
// else if (son >= 10){
//     page.innerText += "son 10 dan katta"
// }
const page = document.getElementById("page")
const list = document.getElementById("list")

// 2.masala
// 0.2 juft toq topish

// let ishoralar = [1,2,2,2,5,7,"g","j","t","t","d"]
// let son = []
// let harf=[]

// ishoralar.filter((e) => {
//     if( typeof e == "number"){
//         son.push(e)
//         page.innerText += son,"sonlar"
//     }
//     else{
//         harf.push(e)
//         list.innerText += "harflar",harf
//     }
// }); 
// console.log(...son)
// console.log(...harf)


// 3.masala
// 0.3 1 dan 12 gacha son kiritish va ularda oylarni ifidalash
let oy = Math.floor(Math.random()*11)+2
 
// let oylar = +prompt("Qaysi oy kerak:")
switch(oy){
    case 1: page.innerText += "Yanvar"; break;
    case 2: page.innerText += "Fevral"; break;
    case 3: page.innerText += "Mart"; break;
    case 4: page.innerText += "Aprel"; break;
    case 5: page.innerText += "May"; break;
    case 6: page.innerText += "Iyun"; break;
    case 7: page.innerText += "Iyul"; break;
    case 8: page.innerText += "Avgust"; break;
    case 9: page.innerText += "Sentabr"; break;
    case 10: page.innerText += "Oktabr"; break;
    case 11: page.innerText += "Noyabr"; break;
    case 12: page.innerText += "Dekabr"; break;
    default: page.innerText += "Bu oy mavjut emas"
}
list.innerText += oy
// // funktion deqloration
// function salomBerdik(ism) {
//     console.log("Salom Elbekjon!")
// }
// salomBerdik()

// // function expression
// const assalomuAlaykum = function (ism){
//     console.log(`Assalomu Alaykum! ${ism}`)
// }
// assalomuAlaykum("Munisbek")
// // errov function
// const assalom = (ism) => {
//     console.log(`Assalomu alaykum! ${ism}`)
// }
// assalom("Elbek")
// assalom("Elbekjon")
// // 1 dan 10 gacha bo‘lgan sonlarni chiqaruvchi funksiya yozing.
// const sonlarKetmaketligi = (sonlar)=>{
//     for (let i = 1; i <= 10; i++) {
//         console.log(i)
//     }
// }
// sonlarKetmaketligi()
// // return
// const kvadrat = (son)=>{
//     return son**2
//     console.log(son)
// }
// kvadrat(Math.floor(Math.random()*100))

// // Ismingizni argument qilib olib, salomlashadigan funksiya yarating. (prompt yordamida)
// function meningIsmim(ism) {
//     console.log(`Salom ${ism} yaxshimisan`)
// }
// meningIsmim(prompt("ismingizni kiriting iltimos"))
// // Sonni kvadratga oshiruvchi arrow funksiyani yozing.
// const kvadrat = (son)=>{
//     const daraja = son*son 
//     console.log(daraja);
//     console.log(son);
// }
// kvadrat(Math.floor(Math.random()*10))
//3 ta son qabul qilib o’rtasidagi eng kattasini topadigan fuksiya yozing
let son1 = 5
let son2 = 9  
let son3 = 7
function kichigi(son1,son2,son3) {
    if (son1<son2 && son1<son2){
        console.log(`eng kichigi ${son1}`);
    }
    else if(son2<son1 && son2<son3){
        console.log(`eng kichigi ${son2}`);
    }
    else{
        console.log(`eng kichigi ${son3}`);
    }
}
kichigi(son1,son2,son3)

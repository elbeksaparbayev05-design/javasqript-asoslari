// for (let i = 1; i <= 10 ; i++) { 
    // console.log(i)
    // if(i == 8) continue;
    // console.log(i)
    // if(i == 7) break;
    // console.log(i)
// }

// let i=1; i(1) <= 10 (true); console.log(1); i = 1 + 1 = 2
// let i=2; i(2) <= 10 (true); console.log(2); i = 2 + 1 = 3
// ...
// let i=9; i(9) <= 10 (true); console.log(9); i = 9 + 1 = 10
// let i=10; i(10) <= 10 (true); console.log(10); i = 10 + 1 = 11
// let i=11; i(11) <= 10 (false)


// 10 da 1gacha teskari sanash
// for (let i = 10; i >= 1 ; i--) {
    // console.log(i) 
// }

// 1dan 15gacha sanatish
// for (let i = 1; i <= 15 ; i = i+ 2) {
    // console.log(i)
//  }

// 1dan 30gacha sonlar orasidan rga bo'linadigan 3ga bo'limaydigan sonlar chiqarish
// for (let i = 1; i <= 30 ; i++) {
    // if(i % 5 == 0 &&  !(i % 3 == 0)) console.log(i) 
// }

// 1dan 50gacha sonlar orasidan 5ga va 4ga karralisonlar topish 
for (let i = 1; i <= 50 ; i++) {
    if(i % 2 == 0 &&  i % 4 == 0) console.log(i) 
}

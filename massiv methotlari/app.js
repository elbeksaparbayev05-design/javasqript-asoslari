// for loop
/*let sonlar = [1,2,3]
for (const son of sonlar) {
    console.log(son);
}
*/
/*let harflar = ["a","b","c"]
for (const harf of harflar) {
    if(harf == 'a' ){
        console.log(`1 - ${harf}`);
    }
    else if (harf == 'b' ) {
        console.log(`2 - ${harf}`);
        
    } else {
        console.log(`3 - ${harf}`);
        
    }
    
}*/
/*let karrali = [2,4,6,8]
for (const karra of karrali) {
    console.log(karra ,'-', karra ** 2);
}*/

// map
/*let kvatlari = [1,2,3]
console.log(kvatlari);
const mapKvadratlari = kvatlari.map((b) => {
    return b ** 2
})
console.log(mapKvadratlari);
*/
/*let ismlar = ["ali","vali"]
let ism = ismlar.map((ot)=>{
    return ot.toUpperCase()
})
console.log(ism);
*/
/*let qosh =  [10,20,30]
console.log(qosh);

let qoshilgan = qosh.map((son)=>{
    return son + 5
})
console.log(qoshilgan);
*/

// filter
/*let tengsizlik = [5,12,3,20]
console.log(tengsizlik);
const tenglama = tengsizlik.filter((number)=>{
     if(number > 10 ){
        console.log(`10dan katta sonlar ${number}`);
    }
    else{
        console.log(`10dan kichik sonlar ${number}`);
        
    }
    return
})
*/
/*let mevalar =["olma","banan","nok"]
const saralamoq = mevalar.filter((meva)=>{
    if (meva.length > 4) {
        console.log(`Uzunliki 4 dan katta ${meva}`);
    }else{
        console.log(`Uzunliki 4 dan kichik ${meva}`);
    }
    return
})
console.log(saralamoq);*/

/*let bilmayman = [true,false,true]
let bilaman = bilmayman.filter((bilim)=>{
    if(bilim == true){
        console.log(`togri ${bilim}`);
    }
    else{
        console.log(`noro'g'ri ${bilim}`);
        
    }
        return
})
console.log(bilaman);
*/
// some
/*let tekshir = [2,7,9]
let sonlar = tekshir.some((son)=>{
    return son % 2 == 0
})
console.log(sonlar);*/
/*let ismlar = ['Ali','Vali','Sami']
let ot = ismlar.some((ism)=>{
    return ism.length>4
})
console.log(ot);*/
/*let manfiy =[10,-3,8]
let tekshir = manfiy.some((son)=>{
    return son < 0
})
console.log(tekshir);
*/

// every
/*let juftmi = [2,4,6]
let soroq = juftmi.every((ism)=>{
    return ism % 2==0
})
console.log(soroq);
*/
/*let kattmi = [5,10,15]
let tekshir = kattmi.every((son)=>{
    return son > 0
})
console.log(tekshir);*/
/*let uzunlik =["AA","BB","CC"]
let tekshir = uzunlik.every((harf)=>{
    return harf.length >= 2
})
console.log(tekshir);*/

// find
/*let kattason = [3,10,18]
let tekshir = kattason.find((son)=>{
    return son>10
})
console.log(tekshir);
*/
/*let meva = ["olma","nok","gilos"]
let tekshir = meva.find((meva)=>{
    return meva.length > 4
})
console.log(tekshir);*/
let element = [5,12,8,130]
let tekshir = element.find((el)=>{
    return el > 10
})
console.log(tekshir);

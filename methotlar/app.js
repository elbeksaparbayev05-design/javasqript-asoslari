// filter
let biroronimalar = [
    {name: "elbek", surname:"saparbayev", age:16, location:"shovot"},
    {name: "munisbek", surname:"saparbayev", age:12, location:"shovot"},
    {name: "amirxon", surname:"saparbayev", age:8, location:"shovot"},
    {name: "xoyotxon", surname:"saparbayeva", age:10, location:"shovot"},
]
console.log(biroronimalar);

const filtebirornima = biroronimalar.filter((birnima)=>{
    if (birnima.age > 10 ) {
        // console.log(`${birnima.name} katta va ${birnima.age} yoshda`);
        // birnima.name.shift()
    }
    else if(birnima.age < 10 ){
        console.log(`${birnima.name} hali yosh bola va u ${birnima.age} yoshda `);
    }
    return
})
console.log(filtebirornima);

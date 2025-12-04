const ism = document.getElementById('ism');
const familiya = document.getElementById('familiya');
const yosh = document.getElementById('yosh');
const email = document.getElementById('email');
const hobbi = document.getElementById('hobbi');
const shior = document.getElementById('shior');
const manzil = document.getElementById('manzil');
const matn = document.getElementById('matin')

// let soz = [];
const shaxs ={
    ism: "Elbek",
    familiya: "Saparboyev",
    yosh: "16",
    email: "elbeksaparboyev05@gmail.com",
    hobbi: "Valeybol",
    shior: "one day or dey one",
    manzil: "Oqoltin mahalla; Sholikor ko'cha; 104-uy"
}
console.log("ism:",shaxs.ism)
console.log("familiya:",shaxs.familiya)
console.log("yosh:",shaxs.yosh)
console.log("hobbi",shaxs.hobbi)
console.log("email:",shaxs.email)
console.log("manzil:",shaxs.manzil)
console.log("shior:",shaxs.shior)
// matnlar
ism.addEventListener('click' ,()=> { 
    let soz = [];
    matn.innerHTML= shaxs.ism
    console.log(soz)
})
familiya.addEventListener('click' ,()=> { 
    let soz = [];
    matn.innerHTML= shaxs.familiya
})
yosh.addEventListener('click' ,()=> { 
    let soz = [];
    matn.innerHTML= shaxs.yosh
})
email.addEventListener('click' ,()=> { 
    let soz = [];
    matn.innerHTML= shaxs.email
})
hobbi.addEventListener('click' ,()=> { 
    let soz = [];
    matn.innerHTML= shaxs.hobbi
})
shior.addEventListener('click' ,()=> { 
    let soz = [];
    matn.innerHTML= shaxs.shior
})
manzil.addEventListener('click' ,()=> { 
    let soz = [];
    matn.innerHTML= shaxs.manzil
})

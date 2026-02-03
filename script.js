


let Oquvchi = prompt("Oquvchini ismini kriting");
console.log("Oquvchi: " + Oquvchi.toUpperCase());

let age = prompt("Oquvchini yoshini kriting");
console.log("Yoshi: " + age)
let Matematika = prompt("Oquvchini matematikadan bahosi");
let IT = prompt("Oquvchini IT dan bahosi");
let Ingilis = prompt("Oquvchini Ingilis tilidan bahosi");
let ball = Math.ceil((Number(Matematika) + Number(IT) + Number(Ingilis)) / 3)
console.log("Oquvchining bahosi ortacha bahos: " + ball)


if (ball >= 90) {
    console.log("Natiga: " + "Alo");
} else if (ball >= 60) {
    console.log("Natiga: " + "Yaxshi");
} else if (ball >= 40) {
    console.log("Natiga: " + "Qoniqarsiz");
} else {
    console.log("Natiga: " + "Rasvo");
}

let max = Math.max(Number(Matematika), Number(IT), Number(Ingilis))

if (max == Number(Matematika)) {
    console.log( "Eng kuchli fan: " + "Matematika")

}
else if (max == Number(IT)) {
    console.log( "Eng kuchli fan: " +  "IT")
}
else {
    console.log(  "Eng kuchli fan: " + "Ingiliz")
}

console.log("Ism uzunligi: " + Oquvchi.length )
console.log("Ism " + Oquvchi.slice(0, 1) + " harfi bilan boshlanadi")










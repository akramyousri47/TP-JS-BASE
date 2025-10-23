
//exo1:
var x = 5;
let y = 10;
const z = 15;

console.log("Valeurs initiales :");
console.log("x =", x);
console.log("y =", y);
console.log("z =", z);


x = 20;  
y = 25;  
// z = 30;  // z est une constante.

console.log("\nAprès réassignation :");
console.log("x =", x);
console.log("y =", y);
console.log("z =", z);

//exo2:

function testScope() {
 if (true) {
 var a = "var visible partout";
 let b = "let visible ici seulement";
 }
 console.log(a);
 console.log(b); 

}
testScope();

//exo3:

function sayHello(name) {
  return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("Mouad"));
console.log(sayHelloArrow("Essajdi"));

//exo4:

const person = {
 name: "Sara",
 sayHello: function () {
 console.log("Bonjour " + this.name);
 },
 sayHelloArrow: () => {
 console.log("Bonjour " + this.name);
 },
};
person.sayHello();
person.sayHelloArrow();

//Es6:

import message, { PI, carre } from "./mathUtils.js";

message(); 
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

//exo5

const fruits = ["pomme", "banane", "orange"];


fruits.push("kiwi");

fruits.pop();


console.log(fruits);


//exo6

const nums = [1, 2, 3, 4, 5];
// Multiplie chaque nombre par 2 
console.log(nums.map(n => n * 2));
// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));
// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));

//exo7

console.log(nums.find(n => n > 3));
console.log(nums.some(n => n < 0));
console.log(nums.every(n => n > 0));

//exo8

const user = { id: 1, name: "Ali", city: "Rabat" };
// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`);
// Renommage
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest); 

//exo9

const p = new Promise((resolve) => {
 setTimeout(() => resolve("Opération terminée !"), 2000);
});
p.then(result => console.log(result)); 

//exo10

async function getUsers() {
 try {
 const res = await
fetch("https://jsonplaceholder.typicode.com/users");
 const data = await res.json();
 console.log(data);
 } catch (e) {
 console.error("Erreur :", e.message);
 }
}
getUsers(); 

//exo11

const name = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name}, il est ${hour}h`); 

//exo12

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2); 
function sum(...numbers) {
 return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); 

//exo13

const settings = { theme: null };
console.log(settings.theme ?? "light"); // light
const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city); // undefined

//Gestion des produits

// 1. Définition de la liste des produits
const produits = [
    { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
    { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
    { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
    { nom: "Fromage", prix: 15, expireLe: "2024-03-20" },
    { nom: "Beurre", prix: 12, expireLe: "2025-06-10" }
];

// Date actuelle pour la comparaison
const aujourdHui = new Date();

// 2. Filtrage des produits non expirés
const produitsValides = produits.filter(produit => {
    const dateExpiration = new Date(produit.expireLe);
    return dateExpiration > aujourdHui;
});

// 3. Calcul de la somme totale
const total = produitsValides.reduce((somme, produit) => somme + produit.prix, 0);

// 4. Affichage formaté des résultats
console.log("=== GESTION DES PRODUITS ===");
console.log(`Date du jour: ${aujourdHui.toLocaleDateString('fr-FR')}`);
console.log("");

console.log("TOUS LES PRODUITS:");
produits.forEach(produit => {
    const estExpire = new Date(produit.expireLe) <= aujourdHui;
    const statut = estExpire ? "EXPIRÉ" : "VALIDE";
    console.log(`- ${produit.nom}: ${produit.prix} DH (Expire: ${produit.expireLe}) ${statut}`);
});

console.log("");
console.log("PRODUITS VALIDES:");
produitsValides.forEach(produit => {
    console.log(`- ${produit.nom}: ${produit.prix} DH (Expire: ${produit.expireLe})`);
});

console.log("");
console.log("TOTAL DES PRODUITS VALIDES:");
console.log(`Montant total: ${total} DH`);
console.log(`Nombre de produits valides: ${produitsValides.length}`);

// Fonction utilitaire pour un affichage encore plus formaté
function afficherResumeDetaille() {
    console.log("\n" + "=".repeat(50));
    console.log("RESUME DETAILLE");
    console.log("=".repeat(50));
    
    console.log(`Produits au total: ${produits.length}`);
    console.log(`Produits valides: ${produitsValides.length}`);
    console.log(`Produits expirés: ${produits.length - produitsValides.length}`);
    console.log(`Total des produits valides: ${total} DH`);
    
    console.log("\nListe des produits valides:");
    produitsValides.forEach((produit, index) => {
        console.log(`${index + 1}. ${produit.nom.padEnd(10)} - ${produit.prix.toString().padEnd(3)} DH - Exp: ${produit.expireLe}`);
    });
}

// Appel de la fonction détaillée
afficherResumeDetaille();
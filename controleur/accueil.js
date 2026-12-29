// ILISI Wallet - page d'accueil
let btndec=document.querySelector("#btn-deconnexion"); 
btndec.addEventListener("click",deconnecter);
function deconnecter(){
  window.location.href="../view/index.html";
}


const user= JSON.parse(sessionStorage.getItem("clientcourant"));
console.log(user.nom);
// recuperation des elements dom 
const titulaire=document.querySelector("#titulaire"); 
titulaire.textContent=user.nom+ " " + user.prenom;


let solde = document.querySelector("#solde"); 
solde.textContent=user.solde;

let d =document.querySelector("#devise");
let devise=document.querySelector("#devise-affichee")
devise.textContent=d.value;

let t=document.querySelector("#t");
t.textContent=user.nom+ " " + user.prenom;


let avatar=document.querySelector(".avatar");
avatar.textContent = user.nom.slice(0,1)+user.prenom.slice(0,1);
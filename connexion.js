// ILISI Wallet - page de connexion


let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion"); 


let client={
  email: "zakaria@ilsi.ma",
  mdp:"123456"
} 

let client2 = JSON.parse(localStorage.getItem("client"));

btn_connexion.addEventListener("click",callback); 
function callback(){
  let email=input_email.value;
  let mdp =input_mdp.value;
  if (
        (email == client.email && mdp == client.mdp) ||
        (client2 != null && email == client2.email && mdp == client2.mdp)
    ){
    
    window.location.href="accueil.html";
  }
  else{
   
    let errormsg=document.createElement("p"); 
    errormsg.textContent="email or password incorrect"; 
    let papa=document.querySelector("#message-erreur"); 
    papa.appendChild(errormsg);
  }
}

let btncreercompte=document.querySelector("#lien-inscription");
btncreercompte.addEventListener("click",formulairecreercompte);
function formulairecreercompte(){
  window.location.href="creercompte.html";
}

let btn_afficher_mdp = document.querySelector("#btn-afficher-mdp");

btn_afficher_mdp.addEventListener("click", afficher);

function afficher() {
    if (input_mdp.type == "password") {
        input_mdp.type = "text";
        btn_afficher_mdp.textContent = "Masquer";
    }
    else {
        input_mdp.type = "password";
        btn_afficher_mdp.textContent = "Afficher";
    }
}
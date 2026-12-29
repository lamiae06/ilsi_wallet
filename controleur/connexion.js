import { verifier } from "../module/data.js";

let input_email = document.querySelector("#email");
let input_mdp = document.querySelector("#mdp");
let btn_connexion = document.querySelector("#btn-connexion");



btn_connexion.addEventListener("click", callback);

function callback() {
    let email = input_email.value;
    let mdp = input_mdp.value;

    let client = verifier(email, mdp);

    if (email == client.email && mdp == client.mdp){
        sessionStorage.setItem("clientcourant", JSON.stringify(client))
        window.location.href = "accueil.html";

    } else {
        let papa = document.querySelector("#message-erreur");
        papa.textContent = "Email ou mot de passe incorrect";
    }
}

let btncreercompte = document.querySelector("#lien-inscription");

btncreercompte.addEventListener("click", function() {
    window.location.href = "creercompte.html";
});

let btn_afficher_mdp = document.querySelector("#btn-afficher-mdp");

btn_afficher_mdp.addEventListener("click", afficher);

function afficher() {
    if (input_mdp.type == "password") {
        input_mdp.type = "text";
        btn_afficher_mdp.textContent = "Masquer";
    } else {
        input_mdp.type = "password";
        btn_afficher_mdp.textContent = "Afficher";
    }
}
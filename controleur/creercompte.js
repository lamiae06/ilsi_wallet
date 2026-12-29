
let input_email = document.querySelector("#email");
let input_mdp = document.querySelector("#mdp");
let input_confirmation = document.querySelector("#confirmation");

let btn_inscription = document.querySelector("#btn-inscription");

let btn_afficher_mdp = document.querySelector("#btn-afficher-mdp");
let btn_afficher_confirmation = document.querySelector("#btn-afficher-confirmation");

let client = {
    email: "",
    mdp: ""
};

btn_inscription.addEventListener("click", valider);

function valider() {

    let email = input_email.value;
    let mdp = input_mdp.value;
    let confirmation = input_confirmation.value;

    if (mdp == confirmation && email != "" && mdp != "") {

        client.email = email;
        client.mdp = mdp;

        localStorage.setItem("client", JSON.stringify(client));

        window.location.href = "index.html";

    }
    else {
        let papa = document.querySelector("#message-erreur");
        papa.textContent = "Vérifiez vos informations et vos mots de passe.";
    }
}

btn_afficher_mdp.addEventListener("click", afficherMdp);

function afficherMdp() {

    if (input_mdp.type == "password") {
        input_mdp.type = "text";
        btn_afficher_mdp.textContent = "Masquer";
    }
    else {
        input_mdp.type = "password";
        btn_afficher_mdp.textContent = "Afficher";
    }
}

btn_afficher_confirmation.addEventListener("click", afficherConfirmation);

function afficherConfirmation() {

    if (input_confirmation.type == "password") {
        input_confirmation.type = "text";
        btn_afficher_confirmation.textContent = "Masquer";
    }
    else {
        input_confirmation.type = "password";
        btn_afficher_confirmation.textContent = "Afficher";
    }
}

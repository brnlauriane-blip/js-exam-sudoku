function callAcceptIP_E3(to_check) { //callAcceptIP_E3 (F31) appelle acceptIP_E2 pour chaque ligne
    for (let i = 0; i < to_check.length; i++) {
        if (!acceptIP_E2(to_check[i])) { //acceptIP_E2 renvoie false si la ligne n'est pas valide
            console.error(`Erreur ${i + 1} : ${to_check[i].join(' ')}`); //ligne invalide affichée dans la console
        }
    }
};

//changement de nom F32 en processColumn_E3
function processColumn_E3(to_check) {
    for (let j = 0; j < 9; j++) {
        let column = [];
        for (let i = 0; i < 9; i++) {
            column.push(to_check[i][j]);
        }
        if (!acceptIP_E2(column)) { //appelle acceptIP_E2 pour chaque colonne et verifie si elle est valide
            console.error(`Erreur ${j + 1} : ${column.join(' ')}`); //message d'erreur si la colonne n'est pas valide via la console
        }
    }
};

//changement de nom F33 en processRegion_E3
function processRegion_E3(to_check) {
    for (let boxRow = 0; boxRow < 3; boxRow++) { //parcours des 9 régions 3x3
        for (let boxCol = 0; boxCol < 3; boxCol++) { //idem ici
            let region = [];
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 3; j++) {
                    region.push(to_check[boxRow * 3 + i][boxCol * 3 + j]);
                }
            } if (!acceptIP_E2(region)) { //appelle acceptIP_E2 pour chaque région et verifie si elle est valide
                console.error(
                    `Erreur (${boxRow + 1},${boxCol + 1}) : ${region.join(' ')}` //message d'erreur si la région n'est pas valide via la console
                );
            }
        }
    }
};

function checkSudoku() { 
    let msgDiv = document.getElementById("messages"); // div pour afficher les messages d'erreur présent dans le HTML
    msgDiv.innerHTML = ""; // reset du contenu de la div
    for (let i = 0; i < to_verify.length; i++) {
        let valid = acceptIP_E2(to_verify[i]);
        if (!valid) { //affiche les messages d'erreur dans la page HTML
            msgDiv.innerHTML += "<p style='color:red;'>Erreur dans la ligne " 
                + (i + 1) + " : " + to_verify[i].join(" ") + "</p>";
        }
    }
};



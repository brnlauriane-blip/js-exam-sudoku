//changement de noms F21 en acceptIP_E2 et A en inputParameter; fonction qui verifie si un tableau est un ensemble de 9 elements
function acceptIP_E2(inputParameter) {
    if (inputParameter.length !== 9) //verifier que le tableau a 9 éléments
    { console.error("Erreur : le tableau n'a pas 9 éléments :", inputParameter);
    return false;
    }

    let oldNumbers = new Set();
    for (let i = 0; i < inputParameter.length; i++) {
        let value = inputParameter[i]; //chaque element du tableau est parcouru

        if (typeof value !== "number" || value < 1 || value > 9 || !Number.isInteger(value)) //verifier que chaque élément est un nombre entier entre 1 et 9
        {
            console.error(`Erreur : valeur invalide '${value}' à la position ${i}`);
            return false;
        } if (oldNumbers.has(value)) //verifier si l'élément a déjà été vu 
        {
            console.error(`Erreur : doublon '${value}' trouvé à la position ${i} dans`, inputParameter);
            return false;
        }

        oldNumbers.add(value); //nombre valide && pas de doublon -> pris en compte dans les prochaines itérations
    }
  console.log("Tableau valide :", inputParameter);
    return true;
};



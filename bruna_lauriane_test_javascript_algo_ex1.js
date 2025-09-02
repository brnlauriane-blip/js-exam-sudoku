//création de la variable to_verify et de la grille
let to_verify = new Array(9);
for (let i = 0; i < 9; i++) {
    to_verify[i] = new Array(9).fill(0); 
};
//utilisation de l'annexe (avec l'anomalie 6 en double dans la dernière ligne)
var array_number = [
    "4 2 7 3 5 1 9 8 6",
    "9 8 3 7 6 2 5 1 4",
    "1 5 6 8 9 4 7 2 3",
    "2 3 9 1 8 5 4 6 7",
    "7 4 1 6 3 9 2 5 8",
    "5 6 8 2 4 7 1 3 9",
    "8 7 2 9 1 3 6 4 5",
    "3 9 5 4 2 6 8 7 1",
    "6 1 4 5 7 8 3 9 6"
]; 

//changement de nom F11 en readTable_E1
function readTable_E1() { //remplit le tableau to_verify avec les valeurs de array_number
    for (let i = 0; i < 9; i++) {
        let rowNumbers = array_number[i].split(' ');
        for (let j = 0; j < 9; j++) {
            to_verify[i][j] = parseInt(rowNumbers[j]);
        }
    }
    console.log(to_verify);
}

//changement de nom F12 en displayContent_E1
function displayContent_E1() { //affiche la grille dans la page HTML
    let html = "<table border='1' style='border-collapse: collapse; text-align: center;'>";
    for (let i = 0; i < 9; i++) {
        html += "<tr>";
        for (let j = 0; j < 9; j++) {
            html += "<td style='width:30px; height:30px;'>" + to_verify[i][j] + "</td>";
        }
        html += "</tr>";
    }
    html += "</table>";
    document.getElementById("container").innerHTML = html;
}

//appel de la fonction readTable_E1 et displayTable_E1 au chargement de la page
window.onload = function() {
    readTable_E1();
    displayContent_E1();
};

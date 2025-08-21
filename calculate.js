function calculate() {
    let n1 = parseInt(document.getElementById("n1").value);
    let n2 = parseInt(document.getElementById("n2").value);
    let h2 = document.querySelector("h2"); 
    let se = document.getElementById("se").value;

    if (se === "+") {
        h2.innerText = n1 + n2;
    } else if (se === "-") {
        h2.innerText = n1 - n2;
    } else if (se === "*") {
        h2.innerText = n1 * n2;
    } else if (se === "/") {
        h2.innerText = n1 / n2;
    } else {
        alert("Please select an operator and enter numbers.");
    }
}

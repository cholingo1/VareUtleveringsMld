
var produktListe = [];


document.getElementById("bstnmbr").onclick = leggTilBstNummer;
document.getElementById("leggTil").onclick = leggTilVare;
document.getElementById("norsk").onclick = kopierNorsk;
document.getElementById("engelsk").onclick = kopierEngelsk;
document.getElementById("begge").onclick = kopierBegge;




function leggTilBstNummer () {

    const bestillingsnummer = document.getElementById("bestillingsnummer").value;
    document.getElementById("bstNmbrUtskrift").innerText = bestillingsnummer;
    document.getElementById("bestillingsnummer").value = "";

}

function leggTilVare() {

    var input = document.getElementById("varer").value;
    produktListe.push(input)
    document.getElementById("liste").innerText = produktListe.join("\n");
    document.getElementById("varer").value = "";

}


function kopierNorsk() {
    var bestillingsnummer = document.getElementById("bestillingsnummer").value;
    var varerTekst = produktListe.join("\n");
    var melding = `Hei. Dine varer,

${varerTekst}

har ankommet IT Campus Gjøvik og er klare for henting hos IT-tjenesten i K005. Referer til ${bestillingsnummer} eller dette saksnummeret ved henting. Gi beskjed i denne saken om varene skal hentes av noen andre.

Mvh
Erik
IT Campus Gjøvik`;

    navigator.clipboard.writeText(melding)
}




function kopierEngelsk() {
    var bestillingsnummer = document.getElementById("bestillingsnummer").value;
    var varerTekst = produktListe.join("\n");
    var melding = `Hello, your products,

${varerTekst}

have arrived at IT Campus Gjøvik and are ready for pickup at the IT department in K005. Please refer to ${bestillingsnummer} or this ticket number when picking up. Let us know as a response in this ticket if someone else will be picking up the items on your behalf.

Regards
Erik
IT Campus Gjøvik`;

    navigator.clipboard.writeText(melding)
}


function kopierBegge() {
    var bestillingsnummer = document.getElementById("bestillingsnummer").value;
    var varerTekst = produktListe.join("\n");
    var melding = `Hei. Dine varer,

${varerTekst}

har ankommet IT Campus Gjøvik og er klare for henting hos IT-tjenesten i K005. Referer til ${bestillingsnummer} eller dette saksnummeret ved henting. Gi beskjed i denne saken om varene skal hentes av noen andre.

Mvh
Erik
IT Campus Gjøvik



Hello, your products,

${varerTekst}

have arrived at IT Campus Gjøvik and are ready for pickup at the IT department in K005. Please refer to ${bestillingsnummer} or this ticket number when picking up. Let us know as a response in this ticket if someone else will be picking up the items on your behalf.

Regards
Erik
IT Campus Gjøvik`;

    navigator.clipboard.writeText(melding)
}

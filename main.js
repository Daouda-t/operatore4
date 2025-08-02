let numGattiTotali = 44;
let numGattiInfile = 6;

let numfile = Math.floor(numGattiTotali / numGattiInfile);
console.log(numfile);


let numRimastifuori = numGattiTotali % numGattiInfile;
console.log(numRimastifuori);

let numMancanti = numGattiInfile - numRimastifuori;
console.log(numMancanti);

console.log(`Ci sono ${numfile} file di gatti e ne mancano ${numMancanti} per una nuova fila con un avanzamento di
     ${numRimastifuori}`);
     

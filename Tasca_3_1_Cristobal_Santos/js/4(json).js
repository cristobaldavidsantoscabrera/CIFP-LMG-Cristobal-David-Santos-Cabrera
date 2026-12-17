var meses = [
    "enero", "febrero", "marzo", "abril",
    "mayo", "junio", "julio", "agosto",
    "septiembre", "octubre", "noviembre", "diciembre"
		];

var número = Number(prompt("Introduce el número del mes del 1 al 12:"));

		if (Number.isInteger(número) && número >= 1 && número <= 12) {
			alert(meses[número - 1]);
		} else {
			alert("El mes debe ser un número entero del 1 al 12.");
							}

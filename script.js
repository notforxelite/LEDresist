const vs = document.getElementById("vs");
const ledv = document.getElementById("ledv");
const ledma = document.getElementById("ledma");
const result = document.getElementById("result");

function calculate(){
	const supply = parseFloat(vs.value);
	const led = parseFloat(ledv.value);
	const current = parseFloat(ledma.value) / 1000;
	const ohms = (supply-led) / current;

	result.textContent = Math.round(ohms) + "ohms";
}
calculate();

vs.addEventListener("input", calculate);
ledv.addEventListener("input", calculate);
ledma.addEventListener("input", calculate);

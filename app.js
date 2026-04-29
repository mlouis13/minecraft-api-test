const form = document.querySelector("#spawn-form");
const API = "http://10.69.4.8:3000/v1";
form.addEventListener("submit", (e) => {
	e.preventDefault();
	console.log("lol");
	aaronXtungtungtungsahur();
});
async function aaronXtungtungtungsahur() {
	const data = new FormData(form);
	const type = data.get("type");
	const x = data.get("x");
	const y = data.get("y");
	const z = data.get("z");
	const dimension = data.get("dimension");
	const nameTag = data.get("nbt");
	const response = await fetch("http://10.69.4.8:3000/v1/entities", {
		method: "POST",
		headers: {
			"content-type": "application/json",
		},
		body: JSON.stringify({
			type: "minecraft:spider",
			x: parseInt(x),
			y: parseInt(y),
			z: parseInt(z),
			dimension: "minecraft:overworld",
			nbt: "{CustomName:'\"lol\"'}",
		}),
	});
}

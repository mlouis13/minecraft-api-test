const form = document.querySelector("#spawn-form");
const select = document.querySelector("#type-select");
const delet = document.querySelector("#delete");
const API = "http://10.69.4.8:3000/v1";
document.addEventListener("DOMContentLoaded", () => {
	searchMobs();
});
form.addEventListener("submit", (e) => {
	e.preventDefault();
	console.log("lol");
	aaronXtungtungtungsahur();
});
async function aaronXtungtungtungsahur() {
	const data = new FormData(form);
	const $name = data.get("type").split(" ").join("_");
	const x = data.get("x");
	const y = data.get("y");
	const z = data.get("z");
	const dimension = data.get("dimension");
	const nameTag = data.get("nbt");
	const response = await fetch("http://10.69.2.217:3000/v1/entities", {
		method: "POST",
		headers: {
			"content-type": "application/json",
		},
		body: JSON.stringify({
			type: "minecraft:" + $name,
			x: parseInt(x),
			y: parseInt(y),
			z: parseInt(z),
			dimension: "minecraft:" + dimension,
			nbt: `{CustomName:'${nameTag}'}`,
		}),
	});
}
async function searchMobs() {
	const request = await fetch("http://10.69.2.217:3000/v1/mobs");
	const requestjson = await request.json();
	console.log(requestjson);
	for (let i = 0; i < requestjson.length; i++) {
		createOptions(requestjson[i].image, requestjson[i].name);
	}
}

function createOptions(img, name) {
	const option = document.createElement("option");
	option.value = name;
	option.innerHTML = `<img src="public/${img}"></img> ${name}`;
	select.appendChild(option);
}
delet.addEventListener("click", () => {
	deleteALLMobs();
});
async function deleteALLMobs() {
	const request = await fetch("http://10.69.2.217:3000/v1/entities");
	const requestjson = await request.json();
	console.log(requestjson);
	for (let i = 0; i < requestjson.length; i++) {
		const deleting = await fetch(
			"http://10.69.2.217:3000/v1/entities/" + requestjson[i].id,
			{
				method: "DELETE",
			},
		);
	}
}

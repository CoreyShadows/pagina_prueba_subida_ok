window.onload = function() {
  const nombre = prompt("¿Cómo te llamás?");
  fetch(`https://api.genderize.io?name=${nombre}`)
    .then(res => res.json())
    .then(data => {
      let mensaje;
      if (data.gender === "male") {
        mensaje = `Hola papu 😎`;
      } else if (data.gender === "female") {
        mensaje = ` Hola mamu 💅`;
      } else {
        mensaje = `HOLA ATREVIDO/A, TANTO TE COSTABA PONER EL NOMBRE? 😅`;
      }
      alert(mensaje);
    })
    .catch(error => {
      alert("Ups, hubo un error al detectar el género 😢");
      console.error(error);
    });
};


const buttonAdd = document.getElementById("buttonAdd");
const buttonRemove = document.getElementById("buttonRemove");
const container = document.getElementById("container");
const inputParagraph = document.getElementById("inputParagraph");

buttonAdd.addEventListener("click", function () {
  let text = inputParagraph.value.trim();
  if (text) {
    let paragraph = document.createElement("p");
    paragraph.appendChild(document.createTextNode(text));
    container.appendChild(paragraph);
    inputParagraph.value = "";
  } else {
    alert("Debe ingresar algún texto para ser ingresado");
  }
});

buttonRemove.addEventListener("click", function () {
  const ultimoParrafo = container.lastElementChild;
  if (ultimoParrafo) {
    container.removeChild(ultimoParrafo);
  }
});
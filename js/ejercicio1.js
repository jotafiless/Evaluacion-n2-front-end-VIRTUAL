function validar() {

    var nombre = document.getElementById("txt1").value;
    var apellido = document.getElementById("txt2").value;

    var c1 = document.getElementById("check1").checked;
    var c2 = document.getElementById("check2").checked;

    var opcion = document.getElementById("lista").value;

    if(nombre == "") {
        alert("Ingrese el nombre");
    }
    else if(apellido == "") {
        alert("Ingrese el apellido");
    }

    else if(c1 == false) {
        alert("Debe aceptar terminos");
    }

    else if(c2 == false) {
        alert("Debe confirmar los datos");
    }

    else if(opcion == "") {
        alert("Seleccione una opcion");
    }

    else {
        document.getElementById("modal").style.display = "block";
    }
}

function cerrar() {

    document.getElementById("modal").style.display = "none";

}
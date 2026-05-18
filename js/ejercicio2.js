function verificar() {

    var fecha1 = document.getElementById("inicio").value;
    var fecha2 = document.getElementById("cierre").value;
    
    if(fecha1 == "", fecha2 == "") {
        alert("Debes ingresar las fechas");
    }
    else {
        if(fecha1 > fecha2) {
            alert("Error la fecha inicio es mayor");
        }
        else {
            window.alert("Fechas correctas");
        }
    }
}
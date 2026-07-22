function Ftabs(evt, Name) {
    // Declaramos variables
    var i, tabcontent, tablinks;

    // Obtiene todos los elementos con la clase «tabcontent» y los oculta
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // Selecciona todos los elementos con la clase «tablinks» y elimina la clase «active»
    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // Muestra la pestaña actual y añade la clase «active» al botón para mostrar el contenido
    document.getElementById(Name).style.display = "block";
    evt.currentTarget.className += " active";
}
/* =====================================================
   DATOS DE LA INVITACIÓN: aquí se cambia todo.

   - Cambia solo lo que está entre comillas "así".
   - No borres las comas del final de cada línea.
   - Si dejas algo vacío "", casi siempre se oculta en la página.
   ===================================================== */


const fiesta = {

    // MÚSICA
    musica: "musica/cancion.mp3",
    volumen: 30,   // de 0 (sin sonido) a 100 (lo más fuerte)

    // TEXTOS
    titulo: "Estás invitado al cumpleaños y bautizo de",
    nombre: "Lilith Athenea ",
    edad: "",
    mensaje: "La felicidad se multiplica cuando la compartimos. Quiero que seas parte de este día tan especial.",
    mensajeFinal: "¡No faltes!",

    // FECHA (fechaCuenta es para la cuenta regresiva: año-mes-díaThora)
    fecha: "Sábado 27 de febrero de 2027",
    fechaCuenta: "2027-02-27T12:50:00",

    // MISA
    iglesia: "Parroquia de nuestra señora de Guadalupe",
    horaMisa: "12:50",
    direccionIglesia: "Calle Villa Hermosa 58, Hab. Valle Ceylan, 54150 Tlalnepantla, Méx.",
    iglesiaUrl: "https://share.google/L8tuaSyqaujXzcEBt",

    // SALÓN (mapaEmbed: solo el enlace que va en src="..." del mapa)
    lugar: "Salón \"Banquetes Ceylan\"",
    hora: "14:30",
    direccion: "C. Hermosillo, Hab. Valle Ceylan, 54150 Tlalnepantla, Méx.",
    ubicacionUrl: "https://share.google/U6Lsgq3PoPR22QxkC",
    mapaEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3759.887965871234!2d-99.18786152412498!3d19.546422881757458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f7e0c349e797%3A0xaa0b9c50399de333!2sBanquetes%20ceylan!5e0!3m2!1ses!2smx!4v1797958653260!5m2!1ses!2smx",

    // FAMILIA
    mama: "Brenda Vázquez",
    padrino: "Jorge Lobato",

    // DETALLES
    vestimenta: "Formal",
    regalos: "",

    // BOLETOS Y FORMULARIOS DE ASISTENCIA
    // El número va al final del enlace que mandas:  .../pruebapage/?boletos=3
    // Si el enlace no trae número, se usa el de "boletos".
    boletos: "1",
    formularios: {
        1: "https://docs.google.com/forms/d/e/1FAIpQLScqRjac7H1PqgZZ5dIJBqR52_4IalPqpCtihYS_Bnqs3M6w5g/viewform?embedded=true",
        2: "https://docs.google.com/forms/d/e/1FAIpQLSe8vBMhtMZpXS28avU_M4cGYaa_ix_4_6tv2sZlwBCTchC7Ww/viewform?embedded=true",
        3: "https://docs.google.com/forms/d/e/1FAIpQLSfo-NuXoPwpzIkukcNFk__C6CrNhiyTSHt30_1gQOf78oeR1g/viewform?embedded=true",
        4: "https://docs.google.com/forms/d/e/1FAIpQLSeybBd24PN_eCYP4WTkFUFCa2OWtcL8fUrKTIr1PlmF47p8pQ/viewform?embedded=true",
    },
    altoFormulario: 1150,   // súbelo si el formulario sale cortado

    // FOTOS (van en la carpeta imagenes)
    fotos: [
        "imagenes/foto1.webp",
        "imagenes/circo.png",
        "imagenes/foto3.webp",
		"imagenes/carrusel1.jpg",
		"imagenes/carrusel2.jpg",
		
    ],
    // CARTA junto al formulario, según los boletos del enlace
    cartas: {
        1: "imagenes/lugar1.jpg",
        2: "imagenes/lugar2.jpg",
        3: "imagenes/lugar3.jpg",
        4: "imagenes/lugar4.jpg",
    },
};

const colores = ["#ffb8d4", "#d6c4f7", "#c3f0e0", "#fff1b0", "#bfd8ff"];
const $ = (id) => document.getElementById(id);

function poner(id, texto, ocultarId) {
    const el = $(id);
    const caja = $(ocultarId || id);
    if (texto) {
        el.textContent = texto;
        caja.hidden = false;
    } else {
        caja.hidden = true;
    }
}

$("titulo").textContent = fiesta.titulo;
$("d-nombre").textContent = fiesta.nombre;
$("intro-nombre").textContent = fiesta.nombre;
$("d-nombre-final").textContent = fiesta.nombre;
$("d-fecha").textContent = fiesta.fecha;
$("d-hora").textContent = fiesta.hora;
$("d-lugar").textContent = fiesta.lugar;
$("d-direccion").textContent = fiesta.direccion;
$("d-iglesia").textContent = fiesta.iglesia;
$("d-hora-misa").textContent = fiesta.horaMisa;
$("d-direccion-iglesia").textContent = fiesta.direccionIglesia;
$("d-mama").textContent = fiesta.mama;
$("d-padrino").textContent = fiesta.padrino;

poner("d-edad", fiesta.edad);
poner("d-mensaje", fiesta.mensaje);
poner("d-vestimenta", fiesta.vestimenta, "vestimenta");
poner("d-regalos", fiesta.regalos, "regalos");
poner("d-final", fiesta.mensajeFinal);

// Boletos del enlace (?boletos=3); si no trae o no existe ese formulario, el de datos.js
const boletosEnlace = new URLSearchParams(location.search).get("boletos");
const boletos = Object.hasOwn(fiesta.formularios, boletosEnlace) ? boletosEnlace : String(fiesta.boletos);

if (boletos) {
    const uno = boletos === "1";
    $("d-lugares").textContent = "Hemos reservado " + boletos + (uno ? " lugar" : " lugares") + " para ti";
    $("d-lugares").hidden = false;
}

if (fiesta.ubicacionUrl) {
    $("d-mapa-link").href = fiesta.ubicacionUrl;
    $("d-mapa-link").hidden = false;
}

if (fiesta.iglesiaUrl) {
    $("d-iglesia-link").href = fiesta.iglesiaUrl;
    $("d-iglesia-link").hidden = false;
}

if (fiesta.mapaEmbed) $("d-mapa").src = fiesta.mapaEmbed;
else $("d-mapa").parentElement.hidden = true;
$("d-formulario").src = fiesta.formularios[boletos] || fiesta.formularios[1];
if (fiesta.altoFormulario) $("d-formulario").style.height = fiesta.altoFormulario + "px";

function ponerFoto(caja, src, texto) {
    if (src) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = texto;
        img.loading = "lazy";
        caja.appendChild(img);
    } else {
        const span = document.createElement("span");
        span.textContent = texto;
        caja.appendChild(span);
    }
}
fiesta.fotos.forEach((src, i) => {
    const caja = document.createElement("div");
    caja.className = "foto";
    ponerFoto(caja, src, "Foto " + (i + 1));
    $("d-fotos").appendChild(caja);
});

const cajasFotos = Array.from($("d-fotos").children);
let fotoActiva = 0;

function acomodarFotos() {
    const total = cajasFotos.length;
    cajasFotos.forEach((caja, i) => {
        let d = i - fotoActiva;
        if (d > total / 2) d -= total;
        if (d < -total / 2) d += total;
        const lejos = Math.abs(d);
        caja.style.transform = `translateX(${d * 55}%) translateZ(${-lejos * 160}px) rotateY(${-d * 35}deg)`;
        caja.style.filter = lejos ? `blur(${lejos * 2}px)` : "none";
        caja.style.opacity = lejos > 2 ? 0 : 1 - lejos * 0.25;
        caja.style.zIndex = 10 - lejos;
    });
}

function moverFotos(paso) {
    fotoActiva = (fotoActiva + paso + cajasFotos.length) % cajasFotos.length;
    acomodarFotos();
}

if (cajasFotos.length) {
    acomodarFotos();
    let giro = setInterval(() => moverFotos(1), 3500);
    const reiniciar = () => { clearInterval(giro); giro = setInterval(() => moverFotos(1), 3500); };

    cajasFotos.forEach((caja, i) => caja.addEventListener("click", () => { fotoActiva = i; acomodarFotos(); reiniciar(); }));

    let inicioX = null;
    $("d-fotos").addEventListener("touchstart", (e) => { inicioX = e.touches[0].clientX; }, { passive: true });
    $("d-fotos").addEventListener("touchend", (e) => {
        if (inicioX === null) return;
        const dx = e.changedTouches[0].clientX - inicioX;
        if (Math.abs(dx) > 40) { moverFotos(dx < 0 ? 1 : -1); reiniciar(); }
        inicioX = null;
    });
}
const carta = fiesta.cartas[boletos];
if (carta) ponerFoto($("d-foto-final"), carta, $("d-lugares").textContent);
else $("d-foto-final").hidden = true;

if (fiesta.fechaCuenta) {
    const meta = new Date(fiesta.fechaCuenta).getTime();
    if (!isNaN(meta)) {
        $("cuenta").hidden = false;
        const actualizar = () => {
            let resto = Math.max(0, meta - Date.now());
            const dias = Math.floor(resto / 86400000);
            resto -= dias * 86400000;
            const horas = Math.floor(resto / 3600000);
            resto -= horas * 3600000;
            const min = Math.floor(resto / 60000);
            const seg = Math.floor((resto - min * 60000) / 1000);
            $("c-dias").textContent = dias;
            $("c-horas").textContent = horas;
            $("c-min").textContent = min;
            $("c-seg").textContent = seg;
        };
        actualizar();
        setInterval(actualizar, 1000);
    }
}

const lienzo = $("confeti");
const ctx = lienzo.getContext("2d");
let piezas = [];
let animando = false;
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ajustar() {
    lienzo.width = window.innerWidth;
    lienzo.height = window.innerHeight;
}
ajustar();
window.addEventListener("resize", ajustar);

function lanzarConfeti(x, y) {
    for (let i = 0; i < 90; i++) {
        const angulo = Math.random() * Math.PI * 2;
        const fuerza = 5 + Math.random() * 9;
        piezas.push({
            x, y,
            vx: Math.cos(angulo) * fuerza,
            vy: Math.sin(angulo) * fuerza - 6,
            w: 6 + Math.random() * 7,
            h: 4 + Math.random() * 6,
            giro: Math.random() * Math.PI,
            vgiro: (Math.random() - 0.5) * 0.4,
            color: colores[Math.floor(Math.random() * colores.length)],
            vida: 110 + Math.random() * 50
        });
    }
    if (!animando) {
        animando = true;
        requestAnimationFrame(dibujar);
    }
}

function dibujar() {
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    piezas = piezas.filter(p => p.vida > 0 && p.y < lienzo.height + 20);
    for (const p of piezas) {
        p.vy += 0.35;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.giro += p.vgiro;
        p.vida--;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.giro);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
    }
    if (piezas.length) {
        requestAnimationFrame(dibujar);
    } else {
        animando = false;
        ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    }
}

let audio = null;
const botonMusica = $("musica");

function marcarMusica(sonando) {
    botonMusica.classList.toggle("sonando", sonando);
    botonMusica.setAttribute("aria-label", sonando ? "Pausar música" : "Reproducir música");
}

if (fiesta.musica) {
    audio = new Audio(fiesta.musica);
    audio.loop = true;
    const volumen = Math.min(100, Math.max(0, Number(fiesta.volumen ?? 100))) / 100;
    audio.volume = volumen;
    // En iPhone no se puede cambiar audio.volume; ahí se baja con Web Audio.
    const Contexto = window.AudioContext || window.webkitAudioContext;
    if (Math.abs(audio.volume - volumen) > 0.01 && Contexto) {
        const contexto = new Contexto();
        const ganancia = contexto.createGain();
        ganancia.gain.value = volumen;
        contexto.createMediaElementSource(audio).connect(ganancia).connect(contexto.destination);
        audio.addEventListener("play", () => contexto.resume());
    }
    botonMusica.hidden = false;
    botonMusica.addEventListener("click", () => {
        if (audio.paused) {
            audio.play().then(() => marcarMusica(true)).catch(() => {});
        } else {
            audio.pause();
            marcarMusica(false);
        }
    });
}

const intro = $("intro");
const entrar = $("entrar");
entrar.focus({ preventScroll: true });

entrar.addEventListener("click", () => {
    intro.classList.add("abierto");
    document.body.classList.remove("bloqueado");
    window.scrollTo(0, 0);
    if (audio) {
        audio.play().then(() => marcarMusica(true)).catch(() => {});
    }
    if (!sinMovimiento) {
        lanzarConfeti(window.innerWidth / 2, window.innerHeight * 0.55);
    }
});

const boton = $("botonplim");
boton.addEventListener("click", () => {
    boton.classList.remove("salto");
    void boton.offsetWidth;
    boton.classList.add("salto");
    if (!sinMovimiento) {
        const r = boton.getBoundingClientRect();
        lanzarConfeti(r.left + r.width / 2, r.top + Math.min(r.height * 0.3, window.innerHeight * 0.3));
    }
});

window.addEventListener("message", (e) => {
    if (e.data && e.data.tipo === "color") {
        document.documentElement.style.setProperty(e.data.nombre, e.data.valor);
    }
});

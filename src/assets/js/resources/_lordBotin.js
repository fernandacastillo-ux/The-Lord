// Botín (carrito) de THE LORD.
// - [data-lord-botin-anadir]: botón de cada hamburguesa. Lleva data-id, data-nombre, data-precio y data-imagen.
// - [data-lord-botin-abrir]: botón del nav que abre el panel y muestra el número de unidades.
// - [data-lord-botin]: <dialog> con la lista, el total y las acciones. Sus textos llegan en data-txt-*.
// - [data-lord-botin-mensaje]: textarea de contacto que se rellena con el pedido al llegar con ?pedido=botin.
// Los productos se guardan en localStorage para conservarlos entre páginas e idiomas.

const CLAVE = "theLordBotin";
const EVENTO = "lordbotin:cambio";

const esValido = (item) =>
    item &&
    typeof item.id === "string" &&
    typeof item.nombre === "string" &&
    Number.isFinite(item.precio) &&
    Number.isInteger(item.cantidad) &&
    item.cantidad > 0;

function leer() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE) || "[]");
        return Array.isArray(datos) ? datos.filter(esValido) : [];
    } catch {
        return [];
    }
}

function guardar(items) {
    try {
        localStorage.setItem(CLAVE, JSON.stringify(items));
    } catch {
        // Sin almacenamiento disponible (modo privado estricto): el botín dura lo que la página.
    }
    document.dispatchEvent(new CustomEvent(EVENTO, { detail: items }));
}

// Mientras no haya almacenamiento, se trabaja con una copia en memoria.
let memoria = null;
const obtener = () => memoria ?? (memoria = leer());
const actualizar = (items) => {
    memoria = items;
    guardar(items);
};

const unidades = (items) => items.reduce((total, item) => total + item.cantidad, 0);
const importe = (items) => items.reduce((total, item) => total + item.precio * item.cantidad, 0);

const formateador = (locale) => new Intl.NumberFormat(locale || "es-ES", { style: "currency", currency: "EUR" });

const plantilla = (texto, valores) =>
    String(texto || "").replace(/\{(\w+)\}/g, (_, clave) => (clave in valores ? valores[clave] : ""));

function anunciar(texto) {
    const aviso = document.querySelector("[data-lord-botin-aviso]");
    if (!aviso) return;
    // Vaciar antes permite repetir el mismo anuncio al añadir dos veces seguidas.
    aviso.textContent = "";
    window.setTimeout(() => {
        aviso.textContent = texto;
    }, 60);
}

function prepararAnadir(boton) {
    if (boton.dataset.lordBotinReady) return;
    boton.dataset.lordBotinReady = "true";

    const texto = boton.querySelector("[data-lord-botin-texto]");
    const original = texto?.textContent ?? "";
    let temporizador;

    boton.addEventListener("click", () => {
        const id = boton.dataset.id;
        const precio = Number.parseFloat(boton.dataset.precio);
        if (!id || !Number.isFinite(precio)) return;

        const items = obtener().map((item) => ({ ...item }));
        const existente = items.find((item) => item.id === id);

        if (existente) {
            existente.cantidad += 1;
        } else {
            items.push({
                id,
                nombre: boton.dataset.nombre || id,
                precio,
                imagen: boton.dataset.imagen || "",
                cantidad: 1,
            });
        }

        actualizar(items);
        anunciar(plantilla(boton.dataset.txtAnunciado, { nombre: boton.dataset.nombre || id }));

        boton.classList.add("is-anadido");
        if (texto) texto.textContent = boton.dataset.txtAnadido || original;
        window.clearTimeout(temporizador);
        temporizador = window.setTimeout(() => {
            boton.classList.remove("is-anadido");
            if (texto) texto.textContent = original;
        }, 1600);
    });
}

function prepararAbrir(boton) {
    if (boton.dataset.lordBotinReady) return;
    boton.dataset.lordBotinReady = "true";

    const contador = boton.querySelector("[data-lord-botin-contador]");
    const panel = document.getElementById(boton.getAttribute("aria-controls") || "");

    const pintar = (items, latido) => {
        const total = unidades(items);
        if (contador) {
            contador.textContent = String(total);
            contador.hidden = total === 0;
        }
        boton.setAttribute(
            "aria-label",
            total ? plantilla(boton.dataset.labelLleno, { n: total }) : boton.dataset.labelVacio || "",
        );
        if (latido && total) {
            boton.classList.remove("is-latido");
            // Fuerza el reinicio de la animación si se añade varias veces seguidas.
            void boton.offsetWidth;
            boton.classList.add("is-latido");
        }
    };

    pintar(obtener(), false);
    document.addEventListener(EVENTO, (evento) => pintar(evento.detail, true));
    boton.addEventListener("animationend", () => boton.classList.remove("is-latido"));

    if (!panel || typeof panel.showModal !== "function") return;
    boton.addEventListener("click", () => {
        if (!panel.open) panel.showModal();
    });
}

function crear(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
}

function prepararPanel(panel) {
    if (panel.dataset.lordBotinReady) return;
    panel.dataset.lordBotinReady = "true";

    const lista = panel.querySelector("[data-lord-botin-lista]");
    const vacio = panel.querySelector("[data-lord-botin-vacio]");
    const pie = panel.querySelector("[data-lord-botin-pie]");
    const total = panel.querySelector("[data-lord-botin-total]");
    const cerrar = panel.querySelector("[data-lord-botin-cerrar]");
    const vaciar = panel.querySelector("[data-lord-botin-vaciar]");
    const moneda = formateador(panel.dataset.locale);
    const txt = panel.dataset;

    const boton = (accion, clase, texto, etiqueta, id) => {
        const elemento = crear("button", clase, texto);
        elemento.type = "button";
        elemento.dataset.accion = accion;
        elemento.dataset.id = id;
        elemento.setAttribute("aria-label", etiqueta);
        return elemento;
    };

    const pintar = (items) => {
        if (!lista) return;
        // Recordar el control con foco para recuperarlo tras redibujar la lista.
        const activo = lista.contains(document.activeElement) ? document.activeElement : null;
        const foco = activo ? { id: activo.dataset.id, accion: activo.dataset.accion } : null;

        lista.replaceChildren(
            ...items.map((item) => {
                const fila = crear("li", "lordBotin__item");

                if (item.imagen) {
                    const foto = crear("img", "lordBotin__foto");
                    foto.src = item.imagen;
                    foto.alt = "";
                    foto.width = 70;
                    foto.height = 56;
                    foto.loading = "lazy";
                    fila.append(foto);
                }

                const datos = crear("div", "lordBotin__datos");
                datos.append(
                    crear("p", "lordBotin__nombre", item.nombre),
                    crear("p", "lordBotin__unidad", plantilla(txt.txtUnidad, { precio: moneda.format(item.precio) })),
                );

                const cantidad = crear("div", "lordBotin__cantidad");
                cantidad.setAttribute("role", "group");
                cantidad.setAttribute("aria-label", plantilla(txt.txtCantidad, { nombre: item.nombre }));
                cantidad.append(
                    boton("restar", "lordBotin__paso", "−", plantilla(txt.txtRestar, { nombre: item.nombre }), item.id),
                    crear("span", "lordBotin__numero", String(item.cantidad)),
                    boton("sumar", "lordBotin__paso", "+", plantilla(txt.txtSumar, { nombre: item.nombre }), item.id),
                );

                const subtotal = crear("p", "lordBotin__subtotal", moneda.format(item.precio * item.cantidad));
                const retirar = boton(
                    "retirar",
                    "lordBotin__retirar",
                    "",
                    plantilla(txt.txtRetirar, { nombre: item.nombre }),
                    item.id,
                );

                fila.append(datos, cantidad, subtotal, retirar);
                return fila;
            }),
        );

        const hayItems = items.length > 0;
        lista.hidden = !hayItems;
        if (vacio) vacio.hidden = hayItems;
        if (pie) pie.hidden = !hayItems;
        if (total) total.textContent = moneda.format(importe(items));

        if (foco) {
            const destino =
                lista.querySelector(`[data-id="${CSS.escape(foco.id)}"][data-accion="${foco.accion}"]`) ||
                lista.querySelector(`[data-id="${CSS.escape(foco.id)}"]`) ||
                cerrar;
            destino?.focus();
        }
    };

    pintar(obtener());
    document.addEventListener(EVENTO, (evento) => pintar(evento.detail));

    lista?.addEventListener("click", (evento) => {
        const control = evento.target.closest("[data-accion]");
        if (!control) return;

        const { id, accion } = control.dataset;
        const items = obtener()
            .map((item) => {
                if (item.id !== id) return { ...item };
                if (accion === "retirar") return null;
                const cantidad = item.cantidad + (accion === "sumar" ? 1 : -1);
                return cantidad > 0 ? { ...item, cantidad } : null;
            })
            .filter(Boolean);

        actualizar(items);
    });

    vaciar?.addEventListener("click", () => {
        actualizar([]);
        anunciar(txt.txtVaciado || "");
        cerrar?.focus();
    });

    cerrar?.addEventListener("click", () => panel.close());

    // Un clic sobre el fondo (fuera de la caja) cierra el panel.
    panel.addEventListener("click", (evento) => {
        if (evento.target === panel) panel.close();
    });

    panel.addEventListener("close", () => document.body.classList.remove("lordBotin-abierto"));
    // showModal no dispara un evento propio: se detecta la apertura con el atributo open.
    new MutationObserver(() => {
        document.body.classList.toggle("lordBotin-abierto", panel.open);
    }).observe(panel, { attributes: true, attributeFilter: ["open"] });
}

// En contacto, ?pedido=botin rellena el mensaje con el resumen del botín si aún está vacío.
function rellenarPedido(root) {
    if (new URLSearchParams(window.location.search).get("pedido") !== "botin") return;

    const items = obtener();
    if (!items.length) return;

    root.querySelectorAll("[data-lord-botin-mensaje]").forEach((campo) => {
        if (campo.value.trim()) return;
        const panel = document.querySelector("[data-lord-botin]");
        const moneda = formateador(panel?.dataset.locale);
        const detalle = items.map((item) => `${item.cantidad} × ${item.nombre}`).join(", ");
        const texto = plantilla(panel?.dataset.txtPedido || "{detalle}. Total: {total}", {
            detalle,
            total: moneda.format(importe(items)),
        });
        const maximo = Number.parseInt(campo.getAttribute("maxlength") || "", 10);
        campo.value = maximo > 0 ? texto.slice(0, maximo) : texto;
    });
}

export function lordBotin(root = document) {
    root.querySelectorAll("[data-lord-botin]").forEach(prepararPanel);
    root.querySelectorAll("[data-lord-botin-abrir]").forEach(prepararAbrir);
    root.querySelectorAll("[data-lord-botin-anadir]").forEach(prepararAnadir);
    rellenarPedido(root);

    // Mantiene sincronizadas varias pestañas abiertas del sitio.
    if (!document.documentElement.dataset.lordBotinStorage) {
        document.documentElement.dataset.lordBotinStorage = "true";
        window.addEventListener("storage", (evento) => {
            if (evento.key !== CLAVE) return;
            memoria = leer();
            document.dispatchEvent(new CustomEvent(EVENTO, { detail: memoria }));
        });
    }
}

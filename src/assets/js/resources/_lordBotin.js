// Botín (carrito) de THE LORD.
// - [data-lord-botin-anadir]: botón de cada producto. Lleva data-id, data-nombre, data-precio y data-imagen.
//   Genera a su lado un selector − n + (.lordBotinCantidad) que lo sustituye mientras hay unidades.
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

// Suma o resta unidades de un producto. Si no estaba en el botín y se suma, se crea con
// los datos de `nuevo`; al llegar a 0 desaparece.
function cambiarCantidad(id, delta, nuevo) {
    const items = obtener().map((item) => ({ ...item }));
    const existente = items.find((item) => item.id === id);

    if (existente) {
        existente.cantidad += delta;
    } else if (delta > 0 && nuevo) {
        items.push({ ...nuevo, cantidad: delta });
    }

    actualizar(items.filter((item) => item.cantidad > 0));
}

const cantidadDe = (items, id) => items.find((item) => item.id === id)?.cantidad ?? 0;

// Cada botón "Añadir al botín" genera a su lado un selector − n +. Mientras el producto está
// en el botín se muestra el selector; al volver a 0 reaparece el botón.
function prepararAnadir(boton) {
    if (boton.dataset.lordBotinReady) return;

    const id = boton.dataset.id;
    const precio = Number.parseFloat(boton.dataset.precio);
    if (!id || !Number.isFinite(precio)) return;
    boton.dataset.lordBotinReady = "true";

    const nombre = boton.dataset.nombre || id;
    const producto = { id, nombre, precio, imagen: boton.dataset.imagen || "" };

    // Un botín guardado con una imagen anterior adopta la actual del producto.
    const guardado = obtener().find((item) => item.id === id);
    if (guardado && producto.imagen && guardado.imagen !== producto.imagen) {
        actualizar(obtener().map((item) => (item.id === id ? { ...item, imagen: producto.imagen } : item)));
    }
    // Los textos del selector son los del panel del idioma de la página.
    const txt = document.querySelector("[data-lord-botin]")?.dataset ?? {};

    const selector = crear("div", "lordBotinCantidad");
    if (boton.classList.contains("lordBotinAnadir--compacto")) selector.classList.add("lordBotinCantidad--compacto");
    selector.setAttribute("role", "group");
    selector.setAttribute("aria-label", plantilla(txt.txtCantidad, { nombre }));
    selector.hidden = true;

    const paso = (texto, etiqueta, delta) => {
        const control = crear("button", "lordBotinCantidad__paso", texto);
        control.type = "button";
        control.setAttribute("aria-label", plantilla(etiqueta, { nombre }));
        control.addEventListener("click", () => cambiarCantidad(id, delta, producto));
        return control;
    };

    const restar = paso("−", txt.txtRestar, -1);
    const numero = crear("span", "lordBotinCantidad__numero", "0");
    numero.setAttribute("aria-live", "polite");
    const sumar = paso("+", txt.txtSumar, 1);
    selector.append(restar, numero, sumar);
    boton.after(selector);

    const pintar = (items) => {
        const cantidad = cantidadDe(items, id);
        const focoEnBoton = document.activeElement === boton;
        const focoEnSelector = selector.contains(document.activeElement);

        boton.hidden = cantidad > 0;
        selector.hidden = cantidad === 0;
        numero.textContent = String(cantidad);

        // El foco no se pierde al cambiar de control: pasa al "+" o vuelve al botón.
        if (focoEnBoton && cantidad > 0) sumar.focus();
        if (focoEnSelector && cantidad === 0) boton.focus();
    };

    pintar(obtener());
    document.addEventListener(EVENTO, (evento) => pintar(evento.detail));
    selector.addEventListener("animationend", () => selector.classList.remove("is-latido"));

    boton.addEventListener("click", () => {
        cambiarCantidad(id, 1, producto);
        anunciar(plantilla(boton.dataset.txtAnunciado, { nombre }));
        selector.classList.add("is-latido");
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
        const delta = { sumar: 1, restar: -1, retirar: -cantidadDe(obtener(), id) }[accion] ?? 0;
        if (delta) cambiarCantidad(id, delta);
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

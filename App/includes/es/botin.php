<?php
// Panel del botín (carrito). Lo incluye footer.php, al final del documento, para que esté en todas las
// vistas sin que su H2 aparezca antes del H1 de la página.
// Los textos de las filas los genera _lordBotin.js a partir de los data-txt-*: {nombre}, {precio}, {detalle}, {total}.
?>
<dialog
    class="lordBotin"
    id="lordBotin-es"
    aria-labelledby="lordBotin-titulo-es"
    data-lord-botin
    data-locale="es-ES"
    data-txt-unidad="{precio} / unidad"
    data-txt-cantidad="Unidades de {nombre} en el botín"
    data-txt-sumar="Sumar una unidad de {nombre}"
    data-txt-restar="Quitar una unidad de {nombre}"
    data-txt-retirar="Retirar {nombre} del botín"
    data-txt-vaciado="El botín se ha vaciado"
    data-txt-pedido="Quiero encargar: {detalle}. Total: {total}"
>
    <div class="lordBotin__caja">
        <div class="lordBotin__cabecera">
            <span class="lordRuna lordBotin__runa" aria-hidden="true"></span>
            <div>
                <p class="lordBotin__antetitulo">Tu pedido</p>
                <h2 class="lordBotin__titulo" id="lordBotin-titulo-es">El <em>botín</em></h2>
            </div>
            <button class="lordBotin__cerrar" type="button" aria-label="Cerrar el botín" data-lord-botin-cerrar></button>
        </div>

        <div class="lordBotin__vacio" data-lord-botin-vacio>
            <p>Tu botín está vacío. Elige tu batalla en la carta y súmala aquí.</p>
            <a class="lordEnlace" href="<?= url("/es/hamburguesas") ?>" title="Ver la carta de hamburguesas">
                Ver la carta <span class="lordFlecha" aria-hidden="true"></span>
            </a>
        </div>

        <ul class="lordBotin__lista" aria-label="Hamburguesas del botín" data-lord-botin-lista hidden></ul>

        <div class="lordBotin__pie" data-lord-botin-pie hidden>
            <p class="lordBotin__total"><span>Total</span> <strong data-lord-botin-total></strong></p>
            <a
                class="lordBoton lordBotin__pedir"
                href="<?= url("/es/contacto") ?>?pedido=botin#idForAjax"
                title="Enviar el pedido desde el formulario de contacto"
            >
                Encargar mi botín <span class="lordFlecha" aria-hidden="true"></span>
            </a>
            <button class="lordBotin__vaciar" type="button" data-lord-botin-vaciar>Vaciar el botín</button>
        </div>
    </div>
</dialog>
<p class="lordOculto" aria-live="polite" data-lord-botin-aviso></p>

<?php
// Harrapakinaren panela (saskia). footer.php-k sartzen du dokumentuaren amaieran, ikuspegi guztietan
// egon dadin eta bere H2 orriaren H1aren aurretik ager ez dadin.
// Errenkaden testuak _lordBotin.js-k sortzen ditu data-txt-* atributuetatik: {nombre}, {precio}, {detalle}, {total}.
?>
<dialog
    class="lordBotin"
    id="lordBotin-eu"
    aria-labelledby="lordBotin-titulo-eu"
    data-lord-botin
    data-locale="eu-ES"
    data-txt-unidad="{precio} / unitatea"
    data-txt-cantidad="{nombre}: harrapakineko unitateak"
    data-txt-sumar="{nombre}: unitate bat gehitu"
    data-txt-restar="{nombre}: unitate bat kendu"
    data-txt-retirar="{nombre} harrapakinetik kendu"
    data-txt-vaciado="Harrapakina hustu da"
    data-txt-pedido="Hau eskatu nahi dut: {detalle}. Guztira: {total}"
>
    <div class="lordBotin__caja">
        <div class="lordBotin__cabecera">
            <span class="lordRuna lordBotin__runa" aria-hidden="true"></span>
            <div>
                <p class="lordBotin__antetitulo">Zure eskaera</p>
                <h2 class="lordBotin__titulo" id="lordBotin-titulo-eu"><em>Harrapakina</em></h2>
            </div>
            <button class="lordBotin__cerrar" type="button" aria-label="Harrapakina itxi" data-lord-botin-cerrar></button>
        </div>

        <div class="lordBotin__vacio" data-lord-botin-vacio>
            <p>Zure harrapakina hutsik dago. Aukeratu zure gudua kartan eta gehitu hemen.</p>
            <a class="lordEnlace" href="<?= url("/eu/hanburgesak") ?>" title="Hanburgesen karta ikusi">
                Karta ikusi <span class="lordFlecha" aria-hidden="true"></span>
            </a>
        </div>

        <ul class="lordBotin__lista" aria-label="Harrapakinaren hanburgesak" data-lord-botin-lista hidden></ul>

        <div class="lordBotin__pie" data-lord-botin-pie hidden>
            <p class="lordBotin__total"><span>Guztira</span> <strong data-lord-botin-total></strong></p>
            <a
                class="lordBoton lordBotin__pedir"
                href="<?= url("/eu/harremanetan") ?>?pedido=botin#idForAjax"
                title="Eskaera harremanetarako formulariotik bidali"
            >
                Nire harrapakina eskatu <span class="lordFlecha" aria-hidden="true"></span>
            </a>
            <button class="lordBotin__vaciar" type="button" data-lord-botin-vaciar>Harrapakina hustu</button>
        </div>
    </div>
</dialog>
<p class="lordOculto" aria-live="polite" data-lord-botin-aviso></p>

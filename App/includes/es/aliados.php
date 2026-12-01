<?php
// Sección de extras (patatas y bebidas) en castellano. La usan inicio.php y hamburguesas.php.
// Antes de incluirla, la vista define $aliadosId ("inicio", "carta"...) para que los IDs no se repitan.
// El slug forma el ID del producto en el botín: extra-{slug}. Debe coincidir con el de eu/aliados.php.
$aliadosId = $aliadosId ?? "aliados";
$aliados = [
    [
        "slug" => "patatas",
        "nombre" => "Patatas Drakkar",
        "descripcion" => "Corte casero, sal ahumada y salsa de queso",
        "precio" => "4,50",
        "imagen" => "assets/img/thelord/aliados/patatas.svg",
    ],
    [
        "slug" => "aros",
        "nombre" => "Aros de Odín",
        "descripcion" => "Cebolla crujiente con salsa barbacoa nórdica",
        "precio" => "5,20",
        "imagen" => "assets/img/thelord/aliados/aros.svg",
    ],
    [
        "slug" => "hidromiel",
        "nombre" => "Hidromiel",
        "descripcion" => "Refresco artesano de miel, limón y jengibre",
        "precio" => "3,80",
        "imagen" => "assets/img/thelord/aliados/hidromiel.svg",
    ],
    [
        "slug" => "cerveza",
        "nombre" => "Cerveza del Jarl",
        "descripcion" => "Cerveza tostada local, fría como un fiordo",
        "precio" => "3,50",
        "imagen" => "assets/img/thelord/aliados/cerveza.svg",
    ],
];
?>
<section class="sectLordExtras" id="aliados" aria-labelledby="<?= e($aliadosId) ?>-extras-es">
    <div class="sectLordExtras__visual">
        <img
            class="sectLordExtras__fondo"
            src="<?= asset("assets/img/thelord/extras.webp") ?>"
            width="1100"
            height="1100"
            alt=""
            loading="lazy"
            decoding="async"
        />
        <span class="sectLordExtras__runa" aria-hidden="true">ᚠ</span>
        <p class="sectLordExtras__lema">Ningún guerrero<br />marcha solo</p>
    </div>
    <div class="sectLordExtras__contenido">
        <p class="lordEyebrow">Acompaña tu conquista</p>
        <h2 class="lordTitulo" id="<?= e($aliadosId) ?>-extras-es">Aliados del <em>festín</em></h2>
        <p class="sectLordExtras__intro">
            El complemento perfecto para tu batalla. Patatas crujientes y bebida bien fría.
        </p>
        <div class="sectLordExtras__lista">
            <?php foreach ($aliados as $indice => $aliado): ?>
                <article
                    class="sectLordExtras__item"
                    aria-labelledby="<?= e($aliadosId) ?>-extra-<?= e($aliado["slug"]) ?>-es"
                >
                    <span class="sectLordExtras__numero" aria-hidden="true">0<?= $indice + 1 ?></span>
                    <div>
                        <h3 id="<?= e($aliadosId) ?>-extra-<?= e($aliado["slug"]) ?>-es"><?= e($aliado["nombre"]) ?></h3>
                        <p class="sectLordExtras__descripcion"><?= e($aliado["descripcion"]) ?></p>
                    </div>
                    <p class="sectLordExtras__precio"><?= e($aliado["precio"]) ?> €</p>
                    <button
                        class="lordBotinAnadir lordBotinAnadir--compacto"
                        type="button"
                        title="Añadir al botín"
                        data-lord-botin-anadir
                        data-id="extra-<?= e($aliado["slug"]) ?>"
                        data-nombre="<?= e($aliado["nombre"]) ?>"
                        data-precio="<?= e(str_replace(",", ".", $aliado["precio"])) ?>"
                        data-imagen="<?= asset($aliado["imagen"]) ?>"
                        data-txt-anunciado="Añadido al botín: {nombre}"
                    >
                        <span class="lordBotinAnadir__runa" aria-hidden="true"></span>
                        <span class="lordOculto">Añadir al botín: <?= e($aliado["nombre"]) ?></span>
                    </button>
                </article>
            <?php endforeach; ?>
        </div>
    </div>
</section>

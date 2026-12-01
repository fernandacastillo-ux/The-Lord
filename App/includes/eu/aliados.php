<?php
// Osagarrien atala (patatak eta edariak) euskaraz. inicio.php-k eta hamburguesas.php-k erabiltzen dute.
// Sartu aurretik, ikuspegiak $aliadosId zehazten du ("inicio", "carta"...) IDak errepika ez daitezen.
// Slug-ak produktuaren IDa osatzen du harrapakinean: extra-{slug}. es/aliados.php-koarekin bat etorri behar du.
$aliadosId = $aliadosId ?? "aliados";
$aliados = [
    [
        "slug" => "patatas",
        "nombre" => "Drakkar patatak",
        "descripcion" => "Etxeko ebaketa, gatz ketua eta gazta-saltsa",
        "precio" => "4,50",
        "imagen" => "assets/img/thelord/aliados/patatas.svg",
    ],
    [
        "slug" => "aros",
        "nombre" => "Odinen eraztunak",
        "descripcion" => "Tipula kurruskaria barbakoa-saltsa nordikoarekin",
        "precio" => "5,20",
        "imagen" => "assets/img/thelord/aliados/aros.svg",
    ],
    [
        "slug" => "hidromiel",
        "nombre" => "Eztiardoa",
        "descripcion" => "Ezti, limoi eta jengibrezko freskagarri artisaua",
        "precio" => "3,80",
        "imagen" => "assets/img/thelord/aliados/hidromiel.svg",
    ],
    [
        "slug" => "cerveza",
        "nombre" => "Jarlen garagardoa",
        "descripcion" => "Tokiko garagardo txigortua, fiordo bat bezain hotza",
        "precio" => "3,50",
        "imagen" => "assets/img/thelord/aliados/cerveza.svg",
    ],
];
?>
<section class="sectLordExtras" id="aliados" aria-labelledby="<?= e($aliadosId) ?>-extras-eu">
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
        <p class="sectLordExtras__lema">Gudaririk ez da<br />bakarrik joaten</p>
    </div>
    <div class="sectLordExtras__contenido">
        <p class="lordEyebrow">Lagundu zure konkista</p>
        <h2 class="lordTitulo" id="<?= e($aliadosId) ?>-extras-eu">Oturuntzaren <em>aliatuak</em></h2>
        <p class="sectLordExtras__intro">
            Zure borrokarako osagarri ezin hobea. Patata kurruskariak eta edari hotz-hotza.
        </p>
        <div class="sectLordExtras__lista">
            <?php foreach ($aliados as $indice => $aliado): ?>
                <article
                    class="sectLordExtras__item"
                    aria-labelledby="<?= e($aliadosId) ?>-extra-<?= e($aliado["slug"]) ?>-eu"
                >
                    <span class="sectLordExtras__numero" aria-hidden="true">0<?= $indice + 1 ?></span>
                    <div>
                        <h3 id="<?= e($aliadosId) ?>-extra-<?= e($aliado["slug"]) ?>-eu"><?= e($aliado["nombre"]) ?></h3>
                        <p class="sectLordExtras__descripcion"><?= e($aliado["descripcion"]) ?></p>
                    </div>
                    <p class="sectLordExtras__precio"><?= e($aliado["precio"]) ?> €</p>
                    <button
                        class="lordBotinAnadir lordBotinAnadir--compacto"
                        type="button"
                        title="Harrapakinera gehitu"
                        data-lord-botin-anadir
                        data-id="extra-<?= e($aliado["slug"]) ?>"
                        data-nombre="<?= e($aliado["nombre"]) ?>"
                        data-precio="<?= e(str_replace(",", ".", $aliado["precio"])) ?>"
                        data-imagen="<?= asset($aliado["imagen"]) ?>"
                        data-txt-anunciado="{nombre} harrapakinera gehitu da"
                    >
                        <span class="lordBotinAnadir__runa" aria-hidden="true"></span>
                        <span class="lordOculto">Harrapakinera gehitu: <?= e($aliado["nombre"]) ?></span>
                    </button>
                </article>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php if (env("COOKIELAD_API_KEY", "") !== ""): ?>
    <script defer src="https://webda.eus/apis/cookielad/loader.js?key=<?= e(rawurlencode(env("COOKIELAD_API_KEY"))) ?>&amp;color=d8a630&amp;v=1.799"></script>
<?php endif; ?>

<!-- Google Tag Manager con modo de consentimiento.
     Por defecto todo está denegado: Analytics no guarda cookies hasta que el usuario acepta en CookieLad,
     que envía gtag("consent", "update", ...) al aceptar o rechazar.
     Sin <noscript>: sin JavaScript no hay aviso de cookies y, por tanto, no hay consentimiento. -->
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        dataLayer.push(arguments);
    }

    // Si el usuario ya decidió en una visita anterior, se aplica su elección desde el principio.
    function leerCookieConsentimiento(nombre) {
        return document.cookie.split("; ").indexOf(nombre + "=true") !== -1 ? "granted" : "denied";
    }

    gtag("consent", "default", {
        analytics_storage: leerCookieConsentimiento("cookie_analytics"),
        ad_storage: leerCookieConsentimiento("cookie_marketing"),
        ad_user_data: leerCookieConsentimiento("cookie_marketing"),
        ad_personalization: leerCookieConsentimiento("cookie_marketing"),
        personalization_storage: leerCookieConsentimiento("cookie_social"),
        functionality_storage: leerCookieConsentimiento("cookie_custom"),
        security_storage: "granted",
        wait_for_update: 500
    });

    dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
</script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MRFXFLGN"></script>
<!-- Fin Google Tag Manager -->

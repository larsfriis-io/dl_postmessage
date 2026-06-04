(function() {
    window.gtm_dl_postmessage = window.gtm_dl_postmessage || {};

    window.gtm_dl_postmessage.hasMessageListener = function() {
        return window.gtm_dl_postmessage._hasMessageListener === true;
    };

    window.gtm_dl_postmessage.addMessageListener = function(allowedOrigins) {
        if (window.gtm_dl_postmessage.hasMessageListener()) {
            return;
        }

        window.gtm_dl_postmessage._hasMessageListener = true;

        window.addEventListener('message', function(event) {
            if (allowedOrigins !== '*') {
                var allowed = false;

                for (var i = 0; i < allowedOrigins.length; i++) {
                    if (allowedOrigins[i].origin === event.origin) {
                        allowed = true;
                        break;
                    }
                }

                if (!allowed) {
                    return;
                }
            }

            if (!event.data || !event.data.dataLayerPush) {
                return;
            }

            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push(event.data.dataLayerPush);
        }, false);
    };

    window.gtm_dl_postmessage.sendMessage = function(dataLayerPush, allowedTargetOrigins) {
        var message = {
            dataLayerPush: dataLayerPush
        };

        if (allowedTargetOrigins === '*') {
            window.parent.postMessage(message, '*');
            return;
        }

        for (var i = 0; i < allowedTargetOrigins.length; i++) {
            window.parent.postMessage(message, allowedTargetOrigins[i].origin);
        }
    };
})();

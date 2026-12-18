// Lector de etiquetas: sirve el idioma español desde un archivo de texto (base64)
(function(){var of=self.fetch.bind(self);self.fetch=function(u,o){var s=String(u&&u.url||u);if(/spa\.traineddata(\.gz)?$/.test(s)){return of(new URL('spa.b64.txt',self.location.href).href).then(function(r){if(!r.ok)throw Error('lang '+r.status);return r.text()}).then(function(t){var b=atob(t.trim()),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Response(a)})}return of(u,o)}})();
importScripts('worker.min.js');

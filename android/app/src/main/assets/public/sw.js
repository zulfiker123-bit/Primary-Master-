/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-43e44e5a'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "384f994169f80c89f4d633776edda53e"
  }, {
    "url": "pwa-512x512.png",
    "revision": "1650f04a8e05b5c29db8e599ccd5a9dd"
  }, {
    "url": "pwa-192x192.png",
    "revision": "a1a518fd40cedd9e5c12ad0783be6336"
  }, {
    "url": "index.html",
    "revision": "e8bf5b0e8f0f2c1397cdfef987de2615"
  }, {
    "url": "icon.svg",
    "revision": "c04efdb684d5a76520ee39fcdff42396"
  }, {
    "url": "favicon.png",
    "revision": "29cc7d4480b0c57cdd56cc384395cde7"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "c64b63ac656c66ce7cfb083531d1c1c8"
  }, {
    "url": "fonts/Kalpurush.woff2",
    "revision": "a43e7768ad2129f687e0ebdcc872377b"
  }, {
    "url": "assets/xlsx-DYM4ZLHr.js",
    "revision": null
  }, {
    "url": "assets/web-DW5GbaKI.js",
    "revision": null
  }, {
    "url": "assets/web-CMoMWm77.js",
    "revision": null
  }, {
    "url": "assets/vendor-ui-BfT9tofk.js",
    "revision": null
  }, {
    "url": "assets/vendor-react-Cvei1QYl.js",
    "revision": null
  }, {
    "url": "assets/studentExcel-Cs3uyOcJ.js",
    "revision": null
  }, {
    "url": "assets/rolldown-runtime-BLXQ4ufn.js",
    "revision": null
  }, {
    "url": "assets/purify.es-D0l3hBMH.js",
    "revision": null
  }, {
    "url": "assets/printHelper-DT3dTAtg.js",
    "revision": null
  }, {
    "url": "assets/jspdf.es.min-BcZ6NcTG.js",
    "revision": null
  }, {
    "url": "assets/index.es-Cm35ax3n.js",
    "revision": null
  }, {
    "url": "assets/index-WxQbnYtZ.css",
    "revision": null
  }, {
    "url": "assets/index-Bakw05dq.js",
    "revision": null
  }, {
    "url": "assets/html2canvas-CPrmOzHZ.js",
    "revision": null
  }, {
    "url": "assets/evaluationSchema2026-Bg12tbEb.js",
    "revision": null
  }, {
    "url": "assets/esm-CuuDSJc6.js",
    "revision": null
  }, {
    "url": "assets/deviceDownload-CxoOY_jN.js",
    "revision": null
  }, {
    "url": "assets/StudentsPage-D6QuaZck.js",
    "revision": null
  }, {
    "url": "assets/PageShell-BWUgPBya.js",
    "revision": null
  }, {
    "url": "assets/EvaluationPage-BUnjHMhL.js",
    "revision": null
  }, {
    "url": "assets/CertificatesPage-C4EXxuL0.js",
    "revision": null
  }, {
    "url": "assets/AdminDashboardPage-2YPaw-XH.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "c64b63ac656c66ce7cfb083531d1c1c8"
  }, {
    "url": "favicon.png",
    "revision": "29cc7d4480b0c57cdd56cc384395cde7"
  }, {
    "url": "icon.svg",
    "revision": "c04efdb684d5a76520ee39fcdff42396"
  }, {
    "url": "pwa-192x192.png",
    "revision": "a1a518fd40cedd9e5c12ad0783be6336"
  }, {
    "url": "pwa-512x512.png",
    "revision": "1650f04a8e05b5c29db8e599ccd5a9dd"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "384f994169f80c89f4d633776edda53e"
  }, {
    "url": "manifest.webmanifest",
    "revision": "855a1d8dc0893a6aa203f624c07ec28d"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html"), {
    denylist: [/^\/api\//]
  }));
  workbox.registerRoute(/\/version\.json(\?.*)?$/i, new workbox.NetworkOnly(), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 15,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 20,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));

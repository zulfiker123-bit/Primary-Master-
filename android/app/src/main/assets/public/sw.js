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
    "revision": "5870c81c4a71182eda7a0681db22f5e0"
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
    "url": "assets/xlsx-zHa97828.js",
    "revision": null
  }, {
    "url": "assets/vendor-ui-C0ITNMgY.js",
    "revision": null
  }, {
    "url": "assets/vendor-react-gyrkq9Qh.js",
    "revision": null
  }, {
    "url": "assets/vendor-firebase-7XmrQkd5.js",
    "revision": null
  }, {
    "url": "assets/types-BXSAMhVu.js",
    "revision": null
  }, {
    "url": "assets/studentExcel-ip3sBl2p.js",
    "revision": null
  }, {
    "url": "assets/schoolDefaults-B7uHJ0wn.js",
    "revision": null
  }, {
    "url": "assets/rolldown-runtime-XKyaHtl9.js",
    "revision": null
  }, {
    "url": "assets/purify.es-Dzkdzyfv.js",
    "revision": null
  }, {
    "url": "assets/printHelper-DrjHScob.js",
    "revision": null
  }, {
    "url": "assets/jspdf.es.min-ClSUyz0t.js",
    "revision": null
  }, {
    "url": "assets/index.es-DBcgP91v.js",
    "revision": null
  }, {
    "url": "assets/index-j3jXuGHS.css",
    "revision": null
  }, {
    "url": "assets/index-0nbCldbq.js",
    "revision": null
  }, {
    "url": "assets/html2canvas-Bw0OShmD.js",
    "revision": null
  }, {
    "url": "assets/flnStudentSync-DJ9JJ9L_.js",
    "revision": null
  }, {
    "url": "assets/evaluationSchema2026-XRqzNMRB.js",
    "revision": null
  }, {
    "url": "assets/digital_studio_desk_1794703906737-ktIJ7BBC.jpg",
    "revision": null
  }, {
    "url": "assets/StudentsPage-DLGGKJBE.js",
    "revision": null
  }, {
    "url": "assets/SchoolRoutinePage-DREKglYo.js",
    "revision": null
  }, {
    "url": "assets/SchoolPortalPage-Bj6mr0Qn.js",
    "revision": null
  }, {
    "url": "assets/PortfolioPage-Cmn1_Jgp.js",
    "revision": null
  }, {
    "url": "assets/PageShell-B_klQnbF.js",
    "revision": null
  }, {
    "url": "assets/NoticesPage-Du3X2HZw.js",
    "revision": null
  }, {
    "url": "assets/MonthlyFlnPage-CR20Pw-S.js",
    "revision": null
  }, {
    "url": "assets/InfoPages-DrbRdwP-.js",
    "revision": null
  }, {
    "url": "assets/EvaluationPage-Bv7P4hNy.js",
    "revision": null
  }, {
    "url": "assets/ContinuousAttendancePage-xkQMuxCu.js",
    "revision": null
  }, {
    "url": "assets/CertificatesPage-DJ2hEi-D.js",
    "revision": null
  }, {
    "url": "assets/ApplicationsPage-CKXQCCiJ.js",
    "revision": null
  }, {
    "url": "assets/AdminDashboardPage-CM6Npvhd.js",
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
    "revision": "d315c0035426e95b84a6ce56ff55daee"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html"), {
    denylist: [/^\/__\/auth/, /^\/__\/firebase/, /^\/api\//]
  }));
  workbox.registerRoute(/\/version\.json(\?.*)?$/i, new workbox.NetworkOnly(), 'GET');
  workbox.registerRoute(/^https:\/\/(identitytoolkit\.googleapis\.com|securetoken\.googleapis\.com|apis\.google\.com|accounts\.google\.com)\/.*/i, new workbox.NetworkOnly(), 'GET');
  workbox.registerRoute(/^https:\/\/[^/]+\.firebaseapp\.com\/__\/.*/i, new workbox.NetworkOnly(), 'GET');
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

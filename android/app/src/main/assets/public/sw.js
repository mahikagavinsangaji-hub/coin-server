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
define(['./workbox-7e5eb42b'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "195aca8140c16c632e847b152b8217bb"
  }, {
    "url": "pwa-512x512.png",
    "revision": "d6eb460af3df20499ee1598c0b9c0eb0"
  }, {
    "url": "pwa-192x192.png",
    "revision": "d0860edb978a162e82f60d8b33f227d0"
  }, {
    "url": "index.html",
    "revision": "3863aba66b8ae26b81d92c950907fde7"
  }, {
    "url": "favicon.png",
    "revision": "d5e04c07380cc9d5fe435c75d7d53ae1"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "010f0beff8fb5f3c9613e95704dae142"
  }, {
    "url": "assets/XZPvW3yZ.js",
    "revision": null
  }, {
    "url": "assets/QE2-mubg.js",
    "revision": null
  }, {
    "url": "assets/Dv36OVVV.js",
    "revision": null
  }, {
    "url": "assets/DoHqwKmD.js",
    "revision": null
  }, {
    "url": "assets/DTpW73rE.js",
    "revision": null
  }, {
    "url": "assets/DEkaH4jb.js",
    "revision": null
  }, {
    "url": "assets/DD8WWpGO.js",
    "revision": null
  }, {
    "url": "assets/D0wcs7R2.js",
    "revision": null
  }, {
    "url": "assets/CYbKKDuk.css",
    "revision": null
  }, {
    "url": "assets/CJSs6bqJ.js",
    "revision": null
  }, {
    "url": "assets/BwzJHgmn.js",
    "revision": null
  }, {
    "url": "assets/Buv5rr1j.js",
    "revision": null
  }, {
    "url": "assets/BSMFQrcJ.js",
    "revision": null
  }, {
    "url": "assets/B6qGxNWf.js",
    "revision": null
  }, {
    "url": "assets/0VHX_w2Y.js",
    "revision": null
  }, {
    "url": "assets/aistudio/image_d0cf87b3.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_b33b1c4e.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_99f2cf7b.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_86ab0872.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_6c310b5b.png",
    "revision": null
  }, {
    "url": "assets/aistudio/image_43b2fd5f.png",
    "revision": null
  }, {
    "url": "assets/aistudio/Gemini_Generated_Image_au5s1bau5s1bau5s_1f15be80.jfif",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "010f0beff8fb5f3c9613e95704dae142"
  }, {
    "url": "favicon.png",
    "revision": "d5e04c07380cc9d5fe435c75d7d53ae1"
  }, {
    "url": "pwa-192x192.png",
    "revision": "d0860edb978a162e82f60d8b33f227d0"
  }, {
    "url": "pwa-512x512.png",
    "revision": "d6eb460af3df20499ee1598c0b9c0eb0"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "195aca8140c16c632e847b152b8217bb"
  }, {
    "url": "assets/aistudio/Gemini_Generated_Image_au5s1bau5s1bau5s_1f15be80.jfif",
    "revision": "88a827feb20b52218f769b3976a2cf77"
  }, {
    "url": "manifest.webmanifest",
    "revision": "af1d4f13fa9f61f79eb0cfb766f0746e"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));

}));

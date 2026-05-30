import { endpoint, text, type EndpointResponse } from "lakebed/server";
import { decodeBase64 } from "../shared/decodeBase64";
import { PWA_ICON_SVG } from "../shared/pwaIconSvg";
import { PWA_ICON_192_BASE64, PWA_ICON_512_BASE64 } from "../shared/pwaIcons";
import { PWA_MANIFEST } from "../shared/pwaManifest";
import { PWA_SERVICE_WORKER } from "../shared/pwaServiceWorker";

const ICON_CACHE = "public, max-age=31536000, immutable";

function pngResponse(base64: string): EndpointResponse {
  return {
    kind: "response",
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": ICON_CACHE,
    },
    body: decodeBase64(base64),
  };
}

export const pwaEndpoints = {
  manifest: endpoint({ method: "GET", path: "/manifest.webmanifest" }, () =>
    text(JSON.stringify(PWA_MANIFEST), {
      headers: {
        "Content-Type": "application/manifest+json; charset=utf-8",
        "Cache-Control": "public, max-age=86400",
      },
    })
  ),

  serviceWorker: endpoint({ method: "GET", path: "/sw.js" }, () =>
    text(PWA_SERVICE_WORKER, {
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "no-cache",
        "Service-Worker-Allowed": "/",
      },
    })
  ),

  iconSvg: endpoint({ method: "GET", path: "/icon.svg" }, () =>
    text(PWA_ICON_SVG, {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": ICON_CACHE,
      },
    })
  ),

  icon192: endpoint({ method: "GET", path: "/icon-192.png" }, () => pngResponse(PWA_ICON_192_BASE64)),

  icon512: endpoint({ method: "GET", path: "/icon-512.png" }, () => pngResponse(PWA_ICON_512_BASE64)),
};

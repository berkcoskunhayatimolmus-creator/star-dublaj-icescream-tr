// Star Dublaj Unity — KNetwork Türkçe CDN Proxy (Cloudflare Worker)
// Kullanım:
// 1. manifest_TR.json ve en_TR.json dosyalarını bir GitHub reposuna yükle (raw.githubusercontent.com linkleri).
// 2. Aşağıdaki MANIFEST_URL ve EN_BUNDLE_URL alanlarına kendi raw GitHub linklerini yaz.
// 3. Cloudflare Workers'ta ücretsiz bir Worker oluşturup bu kodu yapıştır ve Deploy et.
// 4. Worker URL'ini (örn. https://stardublaj-kn.seninadin.workers.dev/knetwork) KNetworkConfig -> cdnBaseUrlOverride alanına yaz!

const MANIFEST_URL = "https://raw.githubusercontent.com/berkcoskunhayatimolmus-creator/star-dublaj-icescream-tr/main/data/i18n/manifest.json";
const EN_BUNDLE_URL = "https://raw.githubusercontent.com/berkcoskunhayatimolmus-creator/star-dublaj-icescream-tr/main/data/i18n/bundles/en.json";
const GAME_IS1_MANIFEST_URL = "https://raw.githubusercontent.com/berkcoskunhayatimolmus-creator/star-dublaj-icescream-tr/main/data/i18n/games/ice_scream_1/manifest.json";
const GAME_IS1_BUNDLE_URL = "https://raw.githubusercontent.com/berkcoskunhayatimolmus-creator/star-dublaj-icescream-tr/main/data/i18n/games/ice_scream_1/bundles/en.json";
const ORIGIN_CDN = "https://cdn.keplerians.com";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.toLowerCase();

    // 1. Oyun-özel Ice Scream 1 i18n manifest & bundle
    if (path.endsWith("/data/i18n/games/ice_scream_1/manifest.json")) {
      const resp = await fetch(GAME_IS1_MANIFEST_URL);
      return new Response(await resp.text(), {
        status: resp.status,
        headers: { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", "cache-control": "no-cache" }
      });
    }
    if (path.endsWith("/data/i18n/games/ice_scream_1/bundles/en.json")) {
      const resp = await fetch(GAME_IS1_BUNDLE_URL);
      return new Response(await resp.text(), {
        status: resp.status,
        headers: { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", "cache-control": "no-cache" }
      });
    }

    // 2. Ana KNetwork i18n manifest.json -> Türkçe hash/boyut içeren manifest
    if (path.endsWith("/data/i18n/manifest.json")) {
      const resp = await fetch(MANIFEST_URL);
      return new Response(await resp.text(), {
        status: resp.status,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "access-control-allow-origin": "*",
          "cache-control": "no-cache"
        }
      });
    }

    // 2. i18n bundles/en.json -> Türkçe çevrilmiş 4,634 satırlık KNetwork paketi
    if (path.endsWith("/data/i18n/bundles/en.json")) {
      const resp = await fetch(EN_BUNDLE_URL);
      return new Response(await resp.text(), {
        status: resp.status,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "access-control-allow-origin": "*",
          "cache-control": "no-cache"
        }
      });
    }

    // 3. Diğer tüm görseller, skinler, ikonlar vb. doğrudan orijinal Keplerians CDN'den geçer
    const upstreamUrl = ORIGIN_CDN + url.pathname + url.search;
    return fetch(upstreamUrl, {
      method: request.method,
      headers: request.headers
    });
  }
};

/*
 * Leaflet 預設大頭針（marker）圖示
 * ----------------------------------------------------------------------------
 * 為何要自己指定路徑，唔可以由 Leaflet 自己搵？
 *
 * Leaflet 的 L.Icon.Default 係用「猜」嘅方式搵圖：
 *   1. 插入一個 .leaflet-default-icon-path 的 div，讀它 CSS background-image，
 *      然後切走結尾嘅 `marker-icon.png`，剩下的前綴當成圖檔資料夾；
 *   2. 如果切唔到（猜唔到），就 fallback 去 `link[href$="leaflet.css"]`
 *      的網址，再切走 `leaflet.css`。
 *
 * Angular 生產建置會把 CSS 內的圖片改名成 `marker-icon-<hash>.png`，
 * 所以第 1 步一定切唔到；第 2 步就會把 CDN 網址切成
 * `https://unpkg.com/leaflet@1.9.4/dist`，再拼上 `marker-icon-2x.png`，
 * 變成 `.../distmarker-icon-2x.png`（少了 `/images/`）→ 404。
 * 結果地圖上只剩一個「爛圖示」加 alt 文字，大頭針完全睇唔到。
 *
 * 所以呢三個圖檔放咗喺 src/assets/leaflet/，路徑寫死，唔再靠 Leaflet 猜。
 * 路徑用相對路徑（唔係 /assets/...），部署在子路徑都一樣搵到。
 */

import * as L from 'leaflet';

/** 全 App 共用的大頭針圖示。 */
export const DEFAULT_MARKER_ICON = L.icon({
  iconUrl: 'assets/leaflet/marker-icon.png',
  iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
  shadowUrl: 'assets/leaflet/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});

/**
 * 把預設圖示換成我哋自己嘅版本。
 * 只要在 bootstrap 之前叫一次，之後任何 L.marker() 冇指定 icon 都用這個。
 */
export function installDefaultMarkerIcon(): void {
  L.Marker.prototype.options.icon = DEFAULT_MARKER_ICON;
}

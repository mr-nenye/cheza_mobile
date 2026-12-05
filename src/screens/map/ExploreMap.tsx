import { forwardRef, ReactElement, Ref, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import { StyleSheet } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';

// The published class types collapse to `never` under this project's React 19 JSX types.
const MapWebView = WebView as unknown as (props: {
  ref?: Ref<WebView | null>;
  originWhitelist?: string[];
  source: { html: string; baseUrl?: string };
  style?: object;
  javaScriptEnabled?: boolean;
  domStorageEnabled?: boolean;
  applicationNameForUserAgent?: string;
  scrollEnabled?: boolean;
  bounces?: boolean;
  setSupportMultipleWindows?: boolean;
  onMessage?: (event: WebViewMessageEvent) => void;
  onLoadEnd?: () => void;
}) => ReactElement;

export type ExploreMapTheme = 'Dark' | 'Light';

const styleUrl: Record<ExploreMapTheme, string> = {
  Dark: 'https://tiles.openfreemap.org/styles/dark',
  Light: 'https://tiles.openfreemap.org/styles/positron',
};

const ground: Record<ExploreMapTheme, string> = {
  Dark: '#181b25',
  Light: '#f4f5f7',
};

export type ExploreMapHandle = {
  recenter: (longitude: number, latitude: number) => void;
  setSpots: (spots: { id: string; sport: string; name: string; latitude: number; longitude: number }[]) => void;
};

type Props = {
  theme: ExploreMapTheme;
  latitude: number | null;
  longitude: number | null;
  selectedId: string | null;
  initialZoom: number;
  initialSpotId: string | null;
  onSelect: (id: string | null) => void;
  onPins?: (zoom: number, pins: { id: string; x: number; y: number }[]) => void;
  onReady?: () => void;
};

function mapDocument(theme: ExploreMapTheme) {
  const spots = '[]';
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
<link href="https://unpkg.com/maplibre-gl@5.15.0/dist/maplibre-gl.css" rel="stylesheet" />
<style>
  html, body, #map { margin: 0; height: 100%; width: 100%; background: ${ground[theme]}; }
  .maplibregl-ctrl-bottom-left { bottom: 122px !important; left: 16px !important; max-width: 200px; }
  .maplibregl-ctrl-attrib,
  .maplibregl-ctrl-attrib.maplibregl-compact {
    background: transparent !important;
    background-color: transparent !important;
    color: rgba(199, 203, 212, 0.92);
    font: 8px/10px -apple-system, sans-serif;
    margin: 0 !important;
    padding: 0 !important;
    box-shadow: none !important;
    border-radius: 0 !important;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
  }
  .maplibregl-ctrl-attrib a { color: rgba(199, 203, 212, 0.92); text-decoration: none; }
  .maplibregl-ctrl-attrib-button { display: none !important; }
  button { padding: 0; margin: 0; appearance: none; -webkit-appearance: none; }
  .user {
    width: 16px; height: 16px; border-radius: 999px;
    background: #2f6bff; border: 3px solid #fff;
    box-shadow: 0 0 0 6px rgba(47, 107, 255, 0.28);
  }
  .pin {
    width: 36px; height: 36px; border-radius: 12px; border: 2px solid #fff;
    background: #111318; color: #fff;
    display: flex; align-items: center; justify-content: center;
    font: 700 12px -apple-system, sans-serif;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.28);
    position: relative;
  }
  .pin.on { width: 46px; height: 46px; border-color: #2f6bff; font-size: 14px; }
  .label {
    display: none; position: absolute; top: 42px; left: 50%;
    transform: translateX(-50%);
    background: rgba(14, 18, 27, 0.9); color: #fff;
    font: 600 11px -apple-system, sans-serif;
    padding: 3px 7px; border-radius: 7px; white-space: nowrap;
  }
  body.close .label { display: block; }
  .pin.on .label { top: 50px; }
</style>
</head>
<body>
<div id="map"></div>
<script src="https://unpkg.com/maplibre-gl@5.15.0/dist/maplibre-gl.js"></script>
<script>
  let spots = ${spots};
  const map = new maplibregl.Map({
    container: 'map',
    style: ${JSON.stringify(styleUrl[theme])},
    center: [0, 20],
    zoom: 1.5,
    attributionControl: false,
  });
  map.addControl(new maplibregl.AttributionControl({ compact: false }), 'bottom-left');
  const credit = '<a href="https://openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
  function trimCredit() {
    const node = document.querySelector('.maplibregl-ctrl-attrib-inner');
    if (!node || node.innerHTML === credit) return;
    node.innerHTML = credit;
  }
  map.on('load', trimCredit);
  map.on('styledata', trimCredit);

  const userEl = document.createElement('div');
  userEl.className = 'user';
  let userMarker = null;

  function post(payload) {
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(payload));
  }

  function publishPins() {
    if (!map.isStyleLoaded()) return;
    const pins = spots.map((spot) => {
      const point = map.project([spot.longitude, spot.latitude]);
      return { id: spot.id, x: point.x, y: point.y };
    });
    post({ type: 'pins', zoom: map.getZoom(), pins: pins });
  }

  map.on('click', () => post({ type: 'clear' }));
  map.on('move', publishPins);
  map.on('zoom', publishPins);
  map.on('load', publishPins);
  map.on('idle', publishPins);

  let follow = true;
  let framed = false;

  function whenStyleReady(go) {
    let ran = false;
    const run = () => {
      if (ran || !map.isStyleLoaded()) return;
      ran = true;
      map.off('styledata', run);
      map.off('idle', run);
      go();
    };
    run();
    if (!ran) {
      map.on('styledata', run);
      map.on('idle', run);
    }
  }

  function releaseFollow(event) {
    if (!event.originalEvent || !follow) return;
    follow = false;
  }
  map.on('dragstart', releaseFollow);
  map.on('zoomstart', releaseFollow);

  window.cheza = {
    setStyle(url) { map.setStyle(url); },
    setUser(lng, lat) {
      if (!userMarker) userMarker = new maplibregl.Marker({ element: userEl, anchor: 'center' }).setLngLat([lng, lat]).addTo(map);
      else userMarker.setLngLat([lng, lat]);
    },
    track(lng, lat, zoom) {
      this.setUser(lng, lat);
      if (!follow) return;
      whenStyleReady(() => {
        if (!follow) return;
        if (!framed) {
          framed = true;
          map.flyTo({ center: [lng, lat], zoom: zoom, essential: true });
          return;
        }
        map.easeTo({ center: [lng, lat], duration: 700, essential: true });
      });
    },
    follow(lng, lat, zoom) {
      follow = true;
      framed = false;
      this.track(lng, lat, zoom);
    },
    showSpot(lng, lat, id) {
      follow = false;
      framed = true;
      whenStyleReady(() => {
        map.flyTo({ center: [lng, lat], zoom: 16, essential: true });
        this.select(id);
      });
    },
    select(id) {
      document.querySelectorAll('.pin').forEach((node) => node.classList.toggle('on', !!id && node.dataset.id === id));
    },
    pins() { publishPins(); },
    setSpots(next) {
      spots = next;
      publishPins();
    },
  };
  (window.__chezaQ || []).splice(0).forEach((fn) => fn());
</script>
</body>
</html>`;
}

export const ExploreMap = forwardRef<ExploreMapHandle, Props>(function ExploreMap(
  { theme, latitude, longitude, selectedId, initialZoom, initialSpotId, onSelect, onPins, onReady },
  ref,
) {
  const webRef = useRef<WebView>(null);
  const ready = useRef(false);
  const pending = useRef<string[]>([]);
  const seenTheme = useRef(theme);
  const boot = useRef({ theme, zoom: initialZoom });
  const html = useMemo(() => mapDocument(boot.current.theme), []);

  function run(script: string) {
    const wrapped = `(function(){var go=function(){${script}};if(window.cheza){go();}else{(window.__chezaQ=window.__chezaQ||[]).push(go);}})();true;`;
    if (!ready.current) {
      pending.current.push(wrapped);
      return;
    }
    webRef.current?.injectJavaScript(wrapped);
  }

  useImperativeHandle(ref, () => ({
    recenter(nextLongitude, nextLatitude) {
      run(`window.cheza && window.cheza.follow(${nextLongitude}, ${nextLatitude}, 13.4)`);
    },
    setSpots(next) {
      run(`window.cheza && window.cheza.setSpots(${JSON.stringify(next)})`);
    },
  }));

  useEffect(() => {
    if (seenTheme.current === theme) return;
    seenTheme.current = theme;
    run(`window.cheza && window.cheza.setStyle(${JSON.stringify(styleUrl[theme])})`);
  }, [theme]);

  useEffect(() => {
    run(`window.cheza && window.cheza.select(${JSON.stringify(selectedId)})`);
  }, [selectedId]);

  useEffect(() => {
    if (latitude == null || longitude == null) return;
    run(`window.cheza && window.cheza.track(${longitude}, ${latitude}, ${boot.current.zoom})`);
  }, [initialSpotId, latitude, longitude]);

  function onMessage(event: WebViewMessageEvent) {
    try {
      const message = JSON.parse(event.nativeEvent.data) as {
        type?: string;
        id?: string;
        zoom?: number;
        pins?: { id: string; x: number; y: number }[];
      };
      if (message.type === 'pin' && message.id) onSelect(message.id);
      if (message.type === 'clear') onSelect(null);
      if (message.type === 'pins' && message.pins && message.zoom != null) onPins?.(message.zoom, message.pins);
    } catch {
      // Ignore malformed bridge messages.
    }
  }

  return (
    <MapWebView
      ref={webRef}
      originWhitelist={['*']}
      source={{ html, baseUrl: 'https://tiles.openfreemap.org/' }}
      style={[styles.map, { backgroundColor: ground[theme] }]}
      javaScriptEnabled
      domStorageEnabled
      applicationNameForUserAgent="Cheza"
      scrollEnabled={false}
      bounces={false}
      setSupportMultipleWindows={false}
      onMessage={onMessage}
      onLoadEnd={() => {
        ready.current = true;
        onReady?.();
        const queued = pending.current.splice(0);
        if (queued.length > 0) webRef.current?.injectJavaScript(queued.join('\n'));
      }}
    />
  );
});

const styles = StyleSheet.create({
  map: {
    width: 402,
    height: 874,
  },
});

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const HCM = [106.7009, 10.7769]; // [longitude, latitude]
const HCM_LAT_LNG = [10.7769, 106.7009]; // [latitude, longitude] for Leaflet

function isValidMapboxToken(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed.startsWith('pk.')) return false;
  if (trimmed.includes('DAN_TOKEN')) return false;
  return trimmed.length > 30;
}

function createRedPinIcon() {
  return L.divIcon({
    className: 'osm-pin-marker',
    html: `<svg viewBox="0 0 24 36" width="28" height="40" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 8.5 12 24 12 24s12-15.5 12-24C24 5.37 18.63 0 12 0z" fill="#e63946" stroke="#ffffff" stroke-width="2"/>
      <circle cx="12" cy="12" r="4.5" fill="#ffffff"/>
    </svg>`,
    iconSize: [28, 40],
    iconAnchor: [14, 40],
  });
}

async function reverseGeocode(lng, lat, mapboxToken) {
  if (isValidMapboxToken(mapboxToken)) {
    try {
      const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?language=vi&limit=1&access_token=${encodeURIComponent(mapboxToken)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const name = data?.features?.[0]?.place_name;
        if (name) return name;
      }
    } catch {
      // Fallback to Nominatim below
    }
  }

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&accept-language=vi&lat=${lat}&lon=${lng}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data?.display_name) return data.display_name;
    }
  } catch {
    // Ignore reverse geocoding network errors
  }

  return '';
}

function MapView({ onLocationChange }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);
  const geocodeSeqRef = useRef(0);
  const token = import.meta.env.VITE_MAPBOX_TOKEN;
  const hasRealMapboxToken = isValidMapboxToken(token);

  const [useFallback, setUseFallback] = useState(!hasRealMapboxToken);
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  // Chế độ 1: Mapbox GL JS + MapboxGeocoder khi có VITE_MAPBOX_TOKEN hợp lệ
  useEffect(() => {
    if (useFallback || !hasRealMapboxToken || !containerRef.current) return;

    let map;
    try {
      map = new mapboxgl.Map({
        accessToken: token,
        container: containerRef.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: HCM,
        zoom: 12,
      });
    } catch {
      setTimeout(() => setUseFallback(true), 0);
      return;
    }

    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl());

    const marker = new mapboxgl.Marker({ color: '#e63946' })
      .setLngLat(HCM)
      .addTo(map);
    markerRef.current = marker;

    const geocoder = new MapboxGeocoder({
      accessToken: token,
      mapboxgl,
      marker: false,
      language: 'vi',
      placeholder: 'Tìm địa điểm...',
    });
    map.addControl(geocoder, 'top-left');
    geocoder.on('result', (event) => {
      const [lng, lat] = event.result.center;
      geocodeSeqRef.current += 1;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({
        lng,
        lat,
        placeName: event.result.place_name || '',
      });
    });

    async function selectPoint(event) {
      const { lng, lat } = event.lngLat;
      const reqId = ++geocodeSeqRef.current;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({
        lng,
        lat,
        placeName: 'Đang lấy tên vị trí...',
      });
      const placeName = await reverseGeocode(lng, lat, token);
      if (geocodeSeqRef.current === reqId) {
        callbackRef.current?.({ lng, lat, placeName });
      }
    }
    map.on('click', selectPoint);

    function handleMapError(event) {
      const status = event?.error?.status;
      if (status === 401 || status === 403) {
        setUseFallback(true);
      }
    }
    map.on('error', handleMapError);

    const resizeTimer = setTimeout(() => {
      map.resize();
    }, 150);

    return () => {
      clearTimeout(resizeTimer);
      map.off('click', selectPoint);
      map.off('error', handleMapError);
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [token, hasRealMapboxToken, useFallback]);

  // Chế độ 2: OpenStreetMap (Leaflet) miễn phí khi chưa có token Mapbox hợp lệ hoặc WebGL lỗi
  useEffect(() => {
    if (!useFallback || !containerRef.current) return;

    const map = L.map(containerRef.current, {
      center: HCM_LAT_LNG,
      zoom: 12,
    });
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const marker = L.marker(HCM_LAT_LNG, { icon: createRedPinIcon() }).addTo(map);
    markerRef.current = marker;

    async function selectPoint(event) {
      const { lat, lng } = event.latlng;
      const reqId = ++geocodeSeqRef.current;
      marker.setLatLng([lat, lng]);
      callbackRef.current?.({
        lng,
        lat,
        placeName: 'Đang lấy tên vị trí...',
      });
      const placeName = await reverseGeocode(lng, lat, '');
      if (geocodeSeqRef.current === reqId) {
        callbackRef.current?.({ lng, lat, placeName });
      }
    }
    map.on('click', selectPoint);

    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      clearTimeout(resizeTimer);
      map.off('click', selectPoint);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [useFallback]);

  async function handleOsmSearch() {
    const q = searchText.trim();
    if (!q) return;
    try {
      setSearching(true);
      setSearchError('');
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&accept-language=vi&q=${encodeURIComponent(q)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Không tìm được địa điểm');
      const data = await res.json();
      setSearchResults(data);
      if (data.length === 0) {
        setSearchError('Không tìm thấy địa điểm phù hợp.');
      }
    } catch {
      setSearchError('Lỗi tìm kiếm địa điểm. Bạn có thể nhấn trực tiếp lên bản đồ.');
    } finally {
      setSearching(false);
    }
  }

  function handleSelectResult(item) {
    const lat = parseFloat(item.lat);
    const lng = parseFloat(item.lon);
    if (Number.isNaN(lat) || Number.isNaN(lng)) return;

    geocodeSeqRef.current += 1;
    if (mapRef.current && markerRef.current) {
      markerRef.current.setLatLng([lat, lng]);
      mapRef.current.setView([lat, lng], 15);
    }
    callbackRef.current?.({
      lng,
      lat,
      placeName: item.display_name || '',
    });
    setSearchResults([]);
  }

  return (
    <div className="map-wrapper">
      {useFallback && (
        <>
          <p className="map-token-notice" role="status">
            Chưa cấu hình VITE_MAPBOX_TOKEN hợp lệ — đang dùng bản đồ OpenStreetMap miễn phí (nhấn bản đồ hoặc tìm địa điểm bên dưới).
          </p>
          <div className="map-search-bar">
            <input
              type="text"
              className="text-input map-search-input"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleOsmSearch();
                }
              }}
              placeholder="Tìm địa điểm... (VD: Chợ Bến Thành, TP.HCM)"
            />
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={handleOsmSearch}
              disabled={searching || !searchText.trim()}
            >
              {searching ? 'Đang tìm...' : 'Tìm'}
            </button>
          </div>
          {searchError && <p className="map-search-error">{searchError}</p>}
          {searchResults.length > 0 && (
            <ul className="map-search-results">
              {searchResults.map((item) => (
                <li key={item.place_id}>
                  <button
                    type="button"
                    className="map-search-result-btn"
                    onClick={() => handleSelectResult(item)}
                  >
                    📍 {item.display_name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <div
        ref={containerRef}
        className="map-container"
        aria-label="Bản đồ chọn vị trí"
      />
    </div>
  );
}

export default MapView;

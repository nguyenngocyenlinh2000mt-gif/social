import { useState } from "react";
import { Link } from "react-router-dom";
import MapView from "../components/MapView";

export default function MapPage({ selectedLocation, onChooseLocation }) {
  const [point, setPoint] = useState(selectedLocation || null);

  function choose(location) {
    setPoint(location);
    onChooseLocation(location);
  }

  return (
    <section className="card map-panel" aria-label="Bản đồ cộng đồng">
      <h2>Bản đồ cộng đồng</h2>
      <MapView onLocationChange={choose} />
      {point ? (
        <div className="map-location-info">
          <p>
            <strong>Đã chọn:</strong>{" "}
            {point.placeName
              ? `${point.placeName} (${point.lat.toFixed(5)}, ${point.lng.toFixed(5)})`
              : `${point.lat.toFixed(5)}, ${point.lng.toFixed(5)}`}
          </p>
          <Link to="/create" className="btn-primary btn-sm router-btn-link">
            Sử dụng vị trí này cho bài đăng
          </Link>
        </div>
      ) : (
        <p>Nhấn bản đồ hoặc tìm địa điểm để chọn vị trí.</p>
      )}
    </section>
  );
}

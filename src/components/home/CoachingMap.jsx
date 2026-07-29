import React from "react";
import { divIcon } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { coaching } from "../../data/founderData.js";

const venueMarker = divIcon({
  className: "sima-map-marker",
  html: '<span aria-hidden="true"></span>',
  iconAnchor: [17, 42],
  iconSize: [34, 42],
  popupAnchor: [0, -38],
});

export default function CoachingMap() {
  return (
    <div className="coaching-map" aria-label={`Bản đồ ${coaching.venue}`}>
      <MapContainer
        center={coaching.coordinates}
        zoom={16}
        scrollWheelZoom={false}
        aria-label={`Vị trí ${coaching.venue}`}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker
          position={coaching.coordinates}
          icon={venueMarker}
          alt={coaching.venue}
          title={coaching.venue}
        >
          <Popup>
            <strong>{coaching.venue}</strong>
            <span>{coaching.address}</span>
          </Popup>
        </Marker>
      </MapContainer>
      <span className="coaching-map-label">Vị trí lớp học</span>
    </div>
  );
}

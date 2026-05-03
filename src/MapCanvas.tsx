import { Crosshair, Minus, Plus } from 'lucide-react';
import maplibregl from 'maplibre-gl';
import { useEffect, useRef, useState } from 'react';
import type { Territory } from './data';
import { TabId, territoryGeojson } from './data';
import {
  addGameLayers,
  addLandmarkBubbles,
  addRealmMarkers,
  applyMedievalBaseStyle,
  setExpeditionVisibility,
  setTerritoryVisibility
} from './mapStyle';

type MapCanvasProps = {
  activeTab: TabId;
  showTerritories: boolean;
  onTerritorySelect: (territory: Territory) => void;
};

const COIMBRA: [number, number] = [-8.4265, 40.2075];

export function MapCanvas({ activeTab, showTerritories, onTerritorySelect }: MapCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const playerMarkerRef = useRef<maplibregl.Marker | null>(null);
  const selectedCallbackRef = useRef(onTerritorySelect);
  const [loaded, setLoaded] = useState(false);

  selectedCallbackRef.current = onTerritorySelect;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: COIMBRA,
      zoom: 15.45,
      pitch: 60,
      bearing: -28,
      attributionControl: false,
      cooperativeGestures: true
    });

    mapRef.current = map;
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');

    map.on('load', () => {
      applyMedievalBaseStyle(map);
      addGameLayers(map);
      addLandmarkBubbles(map);
      addRealmMarkers(map);
      setExpeditionVisibility(map, activeTab === 'expedition');
      setTerritoryVisibility(map, showTerritories);

      const player = document.createElement('div');
      player.className = 'player-marker';
      playerMarkerRef.current = new maplibregl.Marker({ element: player })
        .setLngLat(COIMBRA)
        .addTo(map);

      map.on('click', 'realm-territory-fill', (event) => {
        const territory = event.features?.[0]?.properties as Territory | undefined;
        if (territory) {
          selectedCallbackRef.current(territory);
        }
      });

      map.on('mouseenter', 'realm-territory-fill', () => {
        map.getCanvas().style.cursor = 'pointer';
      });

      map.on('mouseleave', 'realm-territory-fill', () => {
        map.getCanvas().style.cursor = '';
      });

      setLoaded(true);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !loaded) {
      return;
    }

    setExpeditionVisibility(map, activeTab === 'expedition');
    setTerritoryVisibility(map, showTerritories);
    map.easeTo({
      center: activeTab === 'expedition' ? [-8.4287, 40.2067] : COIMBRA,
      zoom: activeTab === 'expedition' ? 15.9 : 15.45,
      pitch: activeTab === 'expedition' ? 62 : 60,
      bearing: activeTab === 'expedition' ? -20 : -28,
      duration: 850
    });
  }, [activeTab, loaded, showTerritories]);

  function zoom(delta: number) {
    const map = mapRef.current;
    if (map) {
      map.easeTo({ zoom: map.getZoom() + delta, duration: 280 });
    }
  }

  function centerOnPlayer() {
    const map = mapRef.current;
    if (!map) {
      return;
    }

    if (!navigator.geolocation) {
      map.flyTo({ center: COIMBRA, zoom: 16, duration: 700 });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const center: [number, number] = [
          position.coords.longitude,
          position.coords.latitude
        ];
        playerMarkerRef.current?.setLngLat(center);
        map.flyTo({ center, zoom: 16.4, pitch: 60, duration: 900 });
      },
      () => {
        map.flyTo({ center: COIMBRA, zoom: 16, duration: 700 });
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  }

  return (
    <section className="map-stage" aria-label="Mapa do reino">
      <div ref={containerRef} className="map-canvas" />
      {!loaded && <div className="map-loading">A erguer o reino...</div>}
      <div className="map-vignette" />
      <div className="map-tools" aria-label="Controlos do mapa">
        <button className="icon-button" type="button" onClick={() => zoom(0.7)} aria-label="Aproximar">
          <Plus size={19} strokeWidth={2.2} />
        </button>
        <button className="icon-button" type="button" onClick={() => zoom(-0.7)} aria-label="Afastar">
          <Minus size={19} strokeWidth={2.2} />
        </button>
        <button className="icon-button" type="button" onClick={centerOnPlayer} aria-label="Centrar na posição">
          <Crosshair size={19} strokeWidth={2.2} />
        </button>
      </div>
    </section>
  );
}

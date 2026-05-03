import maplibregl from 'maplibre-gl';
import type { ExpressionSpecification } from 'maplibre-gl';
import { expeditionRoute, landmarkGeojson, routeStops, territories, territoryGeojson } from './data';

const firstLabelLayerIds = [
  'poi_r20',
  'poi_r7',
  'poi_r1',
  'label_other',
  'label_village',
  'label_town',
  'label_city'
];

function setPaint(map: maplibregl.Map, layer: string, property: string, value: unknown) {
  if (map.getLayer(layer)) {
    map.setPaintProperty(layer, property, value);
  }
}

function setLayout(map: maplibregl.Map, layer: string, property: string, value: unknown) {
  if (map.getLayer(layer)) {
    map.setLayoutProperty(layer, property, value);
  }
}

function removeLayer(map: maplibregl.Map, layer: string) {
  if (map.getLayer(layer)) {
    map.removeLayer(layer);
  }
}

function beforeLabels(map: maplibregl.Map) {
  return firstLabelLayerIds.find((id) => map.getLayer(id));
}

function drawBubbleFrame(context: CanvasRenderingContext2D, fill: string) {
  const gradient = context.createRadialGradient(58, 48, 8, 64, 64, 58);
  gradient.addColorStop(0, '#f8e7b8');
  gradient.addColorStop(0.68, fill);
  gradient.addColorStop(1, '#3a2117');

  context.beginPath();
  context.arc(64, 64, 54, 0, Math.PI * 2);
  context.fillStyle = gradient;
  context.fill();
  context.lineWidth = 5;
  context.strokeStyle = '#f3d88c';
  context.stroke();
  context.lineWidth = 2;
  context.strokeStyle = '#412417';
  context.stroke();

  context.beginPath();
  context.arc(45, 38, 13, 0, Math.PI * 2);
  context.fillStyle = 'rgba(255, 255, 255, 0.26)';
  context.fill();
}

function drawCastleGlyph(context: CanvasRenderingContext2D) {
  context.fillStyle = '#6f1b19';
  context.strokeStyle = '#2a130f';
  context.lineWidth = 3;
  context.beginPath();
  context.rect(35, 57, 18, 29);
  context.rect(56, 48, 22, 38);
  context.rect(81, 59, 14, 27);
  context.fill();
  context.stroke();

  context.fillStyle = '#c33a28';
  context.beginPath();
  context.moveTo(31, 57);
  context.lineTo(44, 36);
  context.lineTo(57, 57);
  context.moveTo(53, 48);
  context.lineTo(67, 27);
  context.lineTo(82, 48);
  context.moveTo(77, 59);
  context.lineTo(89, 42);
  context.lineTo(99, 59);
  context.fill();
  context.stroke();

  context.fillStyle = '#f6d786';
  context.fillRect(63, 65, 7, 21);
}

function drawCathedralGlyph(context: CanvasRenderingContext2D) {
  context.fillStyle = '#7f5133';
  context.strokeStyle = '#2a130f';
  context.lineWidth = 3;
  context.beginPath();
  context.rect(39, 56, 50, 30);
  context.rect(53, 42, 21, 44);
  context.fill();
  context.stroke();

  context.fillStyle = '#a93225';
  context.beginPath();
  context.moveTo(34, 56);
  context.lineTo(64, 33);
  context.lineTo(94, 56);
  context.moveTo(49, 42);
  context.lineTo(64, 18);
  context.lineTo(79, 42);
  context.fill();
  context.stroke();

  context.strokeStyle = '#f3d88c';
  context.lineWidth = 2.4;
  context.beginPath();
  context.moveTo(64, 15);
  context.lineTo(64, 25);
  context.moveTo(59, 20);
  context.lineTo(69, 20);
  context.stroke();
}

function drawMarketGlyph(context: CanvasRenderingContext2D) {
  context.fillStyle = '#7b472d';
  context.strokeStyle = '#2a130f';
  context.lineWidth = 3;
  context.beginPath();
  context.rect(36, 59, 56, 27);
  context.fill();
  context.stroke();

  const colors = ['#a92f25', '#d9bd66', '#a92f25', '#d9bd66'];
  colors.forEach((color, index) => {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(30 + index * 18, 57);
    context.lineTo(42 + index * 18, 38);
    context.lineTo(55 + index * 18, 57);
    context.closePath();
    context.fill();
    context.stroke();
  });
}

function drawGuildGlyph(context: CanvasRenderingContext2D) {
  context.fillStyle = '#145d39';
  context.strokeStyle = '#2a130f';
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(64, 28);
  context.lineTo(91, 42);
  context.lineTo(84, 82);
  context.lineTo(64, 94);
  context.lineTo(44, 82);
  context.lineTo(37, 42);
  context.closePath();
  context.fill();
  context.stroke();

  context.strokeStyle = '#f4d68b';
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(51, 62);
  context.lineTo(61, 73);
  context.lineTo(80, 51);
  context.stroke();
}

function createLandmarkBubble(kind: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;

  const context = canvas.getContext('2d');
  if (!context) {
    return null;
  }

  context.clearRect(0, 0, 128, 128);
  context.lineCap = 'round';
  context.lineJoin = 'round';

  const fillByKind: Record<string, string> = {
    castle: '#80342d',
    cathedral: '#7f5b38',
    market: '#8e6a2e',
    guild: '#2d7250'
  };

  drawBubbleFrame(context, fillByKind[kind] ?? '#7f5b38');

  if (kind === 'castle') {
    drawCastleGlyph(context);
  } else if (kind === 'cathedral') {
    drawCathedralGlyph(context);
  } else if (kind === 'market') {
    drawMarketGlyph(context);
  } else {
    drawGuildGlyph(context);
  }

  return context.getImageData(0, 0, 128, 128);
}

function addLandmarkImages(map: maplibregl.Map) {
  ['castle', 'cathedral', 'market', 'guild'].forEach((kind) => {
    const id = `mk-bubble-${kind}`;
    if (map.hasImage(id)) {
      return;
    }

    const image = createLandmarkBubble(kind);
    if (image) {
      map.addImage(id, image, { pixelRatio: 2 });
    }
  });
}

export function applyMedievalBaseStyle(map: maplibregl.Map) {
  setPaint(map, 'background', 'background-color', '#101712');
  setPaint(map, 'natural_earth', 'raster-opacity', 0);
  setPaint(map, 'water', 'fill-color', '#0b3c42');
  setPaint(map, 'waterway_river', 'line-color', '#1d6d72');
  setPaint(map, 'waterway_other', 'line-color', '#26766f');
  setPaint(map, 'park', 'fill-color', '#24472c');
  setPaint(map, 'park', 'fill-opacity', 0.78);
  setPaint(map, 'park_outline', 'line-color', '#5a7446');
  setPaint(map, 'park_outline', 'line-opacity', 0.48);
  setPaint(map, 'landcover_wood', 'fill-color', '#193b25');
  setPaint(map, 'landcover_wood', 'fill-opacity', 0.84);
  setPaint(map, 'landcover_grass', 'fill-color', '#335934');
  setPaint(map, 'landuse_residential', 'fill-color', '#2d2b21');
  setPaint(map, 'landuse_school', 'fill-color', '#3a3324');
  setPaint(map, 'landuse_hospital', 'fill-color', '#3c2d25');
  setPaint(map, 'landuse_cemetery', 'fill-color', '#253f2d');

  setLayout(map, 'road_area_pattern', 'visibility', 'none');
  ['poi_r20', 'poi_r7', 'poi_r1', 'poi_transit'].forEach((layer) => setLayout(map, layer, 'visibility', 'none'));

  removeLayer(map, 'realm-building-shadow');
  removeLayer(map, 'realm-building-outline');
  removeLayer(map, 'realm-prop-ground');
  removeLayer(map, 'realm-medieval-props');

  const labelLayer = beforeLabels(map);
  if (!map.getLayer('realm-building-shadow')) {
    map.addLayer({
      id: 'realm-building-shadow',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'building',
      minzoom: 13,
      paint: {
        'fill-color': '#090605',
        'fill-opacity': ['interpolate', ['linear'], ['zoom'], 13, 0.14, 16, 0.28],
        'fill-translate': [3.2, 2.6],
        'fill-translate-anchor': 'viewport'
      }
    }, labelLayer);
  }

  setLayout(map, 'building', 'visibility', 'visible');
  setPaint(map, 'building', 'fill-color', '#9c6942');
  setPaint(map, 'building', 'fill-opacity', ['interpolate', ['linear'], ['zoom'], 13, 0.42, 15, 0.68, 17, 0.82]);
  setPaint(map, 'building', 'fill-outline-color', '#3c2418');

  setLayout(map, 'building-3d', 'visibility', 'visible');
  setPaint(map, 'building-3d', 'fill-extrusion-base', ['to-number', ['coalesce', ['get', 'render_min_height'], 0]]);
  setPaint(map, 'building-3d', 'fill-extrusion-color', [
    'interpolate',
    ['linear'],
    ['to-number', ['coalesce', ['get', 'render_height'], 8]],
    0,
    '#b47a4e',
    18,
    '#a66c42',
    45,
    '#d19b62'
  ]);
  setPaint(map, 'building-3d', 'fill-extrusion-height', [
    'interpolate',
    ['linear'],
    ['zoom'],
    13,
    0,
    14,
    ['*', ['to-number', ['coalesce', ['get', 'render_height'], 7]], 0.72],
    16,
    ['*', ['to-number', ['coalesce', ['get', 'render_height'], 7]], 1.05]
  ]);
  setPaint(map, 'building-3d', 'fill-extrusion-opacity', ['interpolate', ['linear'], ['zoom'], 13, 0, 14, 0.74, 16, 0.9]);
  setPaint(map, 'building-3d', 'fill-extrusion-vertical-gradient', true);

  map.getStyle().layers?.forEach((layer) => {
    const id = layer.id;
    const isRouteLayer =
      id.startsWith('road_') ||
      id.startsWith('bridge_') ||
      id.startsWith('tunnel_');

    if (layer.type !== 'line' || !isRouteLayer) {
      return;
    }

    if (id.includes('casing')) {
      setPaint(map, id, 'line-color', '#57351f');
      setPaint(map, id, 'line-opacity', 0.94);
      return;
    }

    if (id.includes('rail') || id.includes('hatching')) {
      setPaint(map, id, 'line-color', '#8a7452');
      setPaint(map, id, 'line-opacity', 0.42);
      return;
    }

    if (id.includes('path') || id.includes('pedestrian')) {
      setPaint(map, id, 'line-color', '#bb9b5e');
      setPaint(map, id, 'line-opacity', 0.72);
      return;
    }

    setPaint(map, id, 'line-color', '#d9b66e');
    setPaint(map, id, 'line-opacity', 0.98);
  });

  [
    'highway-name-minor',
    'highway-name-major',
    'label_other',
    'label_town',
    'label_city',
    'label_village',
    'waterway_line_label',
    'water_name_point_label',
    'water_name_line_label'
  ].forEach((layer) => {
    setPaint(map, layer, 'text-color', '#f1d9a1');
    setPaint(map, layer, 'text-halo-color', '#16130d');
  });
}

export function addLandmarkBubbles(map: maplibregl.Map) {
  addLandmarkImages(map);

  const source = map.getSource('realm-landmarks') as maplibregl.GeoJSONSource | undefined;
  if (source) {
    source.setData(landmarkGeojson);
  } else {
    map.addSource('realm-landmarks', {
      type: 'geojson',
      data: landmarkGeojson
    });
  }

  if (!map.getLayer('realm-landmark-shadows')) {
    map.addLayer({
      id: 'realm-landmark-shadows',
      type: 'circle',
      source: 'realm-landmarks',
      minzoom: 13,
      paint: {
        'circle-color': '#050302',
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 13, 10, 16, 18],
        'circle-blur': 0.8,
        'circle-opacity': 0.34,
        'circle-translate': [0, 18],
        'circle-translate-anchor': 'viewport'
      }
    });
  }

  const iconSize = [
    'interpolate',
    ['linear'],
    ['zoom'],
    13,
    ['*', ['to-number', ['get', 'scale']], 0.34],
    15,
    ['*', ['to-number', ['get', 'scale']], 0.48],
    17,
    ['*', ['to-number', ['get', 'scale']], 0.64]
  ] as ExpressionSpecification;

  if (!map.getLayer('realm-landmarks')) {
    map.addLayer({
      id: 'realm-landmarks',
      type: 'symbol',
      source: 'realm-landmarks',
      minzoom: 13,
      layout: {
        'icon-image': ['get', 'icon'] as ExpressionSpecification,
        'icon-size': iconSize,
        'icon-anchor': 'center',
        'icon-allow-overlap': true,
        'icon-ignore-placement': true,
        'icon-pitch-alignment': 'viewport',
        'icon-rotation-alignment': 'viewport',
        'symbol-sort-key': ['to-number', ['get', 'sort']] as ExpressionSpecification
      },
      paint: {
        'icon-opacity': ['interpolate', ['linear'], ['zoom'], 13, 0.84, 15, 0.98]
      }
    });
  }
}

export function addGameLayers(map: maplibregl.Map) {
  if (!map.getSource('realm-territories')) {
    map.addSource('realm-territories', {
      type: 'geojson',
      data: territoryGeojson
    });
  }

  const labelLayer = beforeLabels(map);

  if (!map.getLayer('realm-territory-fill')) {
    map.addLayer({
      id: 'realm-territory-fill',
      type: 'fill',
      source: 'realm-territories',
      paint: {
        'fill-color': ['get', 'color'],
        'fill-antialias': true,
        'fill-opacity': [
          'match',
          ['get', 'status'],
          'owned',
          0.24,
          'rival',
          0.22,
          'guild',
          0.22,
          0.18
        ],
        'fill-outline-color': '#f4d48a'
      }
    }, labelLayer);
  }

  if (!map.getLayer('realm-territory-border')) {
    map.addLayer({
      id: 'realm-territory-border',
      type: 'line',
      source: 'realm-territories',
      layout: {
        'line-cap': 'round',
        'line-join': 'round'
      },
      paint: {
        'line-color': ['get', 'color'],
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 2.2, 17, 5],
        'line-opacity': 0.9,
        'line-blur': 0.7
      }
    }, labelLayer);
  }

  if (!map.getLayer('realm-territory-sketch-light')) {
    map.addLayer({
      id: 'realm-territory-sketch-light',
      type: 'line',
      source: 'realm-territories',
      layout: {
        'line-cap': 'round',
        'line-join': 'round'
      },
      paint: {
        'line-color': '#f2d995',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 1.1, 17, 2.6],
        'line-opacity': 0.72,
        'line-dasharray': [1.1, 1.8],
        'line-translate': [1.2, -0.8]
      }
    }, labelLayer);
  }

  if (!map.getLayer('realm-territory-sketch-dark')) {
    map.addLayer({
      id: 'realm-territory-sketch-dark',
      type: 'line',
      source: 'realm-territories',
      layout: {
        'line-cap': 'round',
        'line-join': 'round'
      },
      paint: {
        'line-color': '#3c2515',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 0.8, 17, 1.8],
        'line-opacity': 0.45,
        'line-dasharray': [2.6, 1.1],
        'line-translate': [-1.1, 0.9]
      }
    }, labelLayer);
  }

  if (!map.getSource('realm-route')) {
    map.addSource('realm-route', {
      type: 'geojson',
      data: expeditionRoute
    });
  }

  if (!map.getLayer('realm-route-shadow')) {
    map.addLayer({
      id: 'realm-route-shadow',
      type: 'line',
      source: 'realm-route',
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': '#182012',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 7, 17, 15],
        'line-opacity': 0.86
      }
    });
  }

  if (!map.getLayer('realm-route-line')) {
    map.addLayer({
      id: 'realm-route-line',
      type: 'line',
      source: 'realm-route',
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': '#a8dc4d',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 4, 17, 10],
        'line-dasharray': [1.2, 0.8]
      }
    });
  }

  if (!map.getSource('realm-route-stops')) {
    map.addSource('realm-route-stops', {
      type: 'geojson',
      data: routeStops
    });
  }

  if (!map.getLayer('realm-route-stops')) {
    map.addLayer({
      id: 'realm-route-stops',
      type: 'circle',
      source: 'realm-route-stops',
      paint: {
        'circle-color': '#ecf4ce',
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 4, 17, 8],
        'circle-stroke-color': '#416f28',
        'circle-stroke-width': 3
      }
    });
  }
}

export function setExpeditionVisibility(map: maplibregl.Map, visible: boolean) {
  const value = visible ? 'visible' : 'none';
  ['realm-route-shadow', 'realm-route-line', 'realm-route-stops'].forEach((layer) => {
    if (map.getLayer(layer)) {
      map.setLayoutProperty(layer, 'visibility', value);
    }
  });
}

export function setTerritoryVisibility(map: maplibregl.Map, visible: boolean) {
  const value = visible ? 'visible' : 'none';
  [
    'realm-territory-fill',
    'realm-territory-border',
    'realm-territory-sketch-light',
    'realm-territory-sketch-dark'
  ].forEach((layer) => {
    if (map.getLayer(layer)) {
      map.setLayoutProperty(layer, 'visibility', value);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-realm-marker]').forEach((marker) => {
    marker.style.display = visible ? '' : 'none';
  });
}

export function addRealmMarkers(map: maplibregl.Map) {
  territories.forEach((territory) => {
    const marker = document.createElement('button');
    marker.className = `realm-marker realm-marker--${territory.status}`;
    marker.type = 'button';
    marker.title = territory.name;
    marker.setAttribute('aria-label', `Território: ${territory.name}`);
    marker.dataset.realmMarker = 'true';
    marker.innerHTML = `<span>${territory.name.slice(0, 1)}</span>`;

    new maplibregl.Marker({
      element: marker,
      anchor: 'bottom'
    })
      .setLngLat(territory.center)
      .addTo(map);
  });
}

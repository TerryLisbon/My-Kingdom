import type { FeatureCollection, LineString, Point, Polygon } from 'geojson';

export type TabId = 'map' | 'expedition' | 'home' | 'guild' | 'profile';

export type TitleRank = {
  title: string;
  points: number;
};

export type TerritoryStatus = 'owned' | 'rival' | 'neutral' | 'guild';

export type Territory = {
  id: string;
  name: string;
  subtitle: string;
  owner: string;
  status: TerritoryStatus;
  color: string;
  center: [number, number];
  firstConqueror: string;
  honor: number;
};

export type LandmarkKind = 'castle' | 'cathedral' | 'market' | 'guild';

export type Landmark = {
  id: string;
  name: string;
  kind: LandmarkKind;
  icon: string;
  scale: number;
  sort: number;
};

export type MedievalPropKind =
  | 'house-a'
  | 'house-b'
  | 'tower'
  | 'castle'
  | 'cathedral'
  | 'tree'
  | 'market';

export type MedievalProp = {
  id: string;
  kind: MedievalPropKind;
  icon: string;
  scale: number;
  rotate: number;
  sort: number;
};

export const titleRanks: TitleRank[] = [
  { title: 'Camponês', points: 0 },
  { title: 'Servo', points: 5 },
  { title: 'Homem Livre', points: 15 },
  { title: 'Escudeiro', points: 35 },
  { title: 'Cavaleiro', points: 70 },
  { title: 'Baronete', points: 120 },
  { title: 'Barão', points: 200 },
  { title: 'Visconde', points: 300 },
  { title: 'Conde', points: 420 },
  { title: 'Marquês', points: 560 },
  { title: 'Duque', points: 720 },
  { title: 'Príncipe', points: 900 },
  { title: 'Rei', points: 1100 },
  { title: 'Imperador', points: 1500 }
];

export const territories: Territory[] = [
  {
    id: 'alta',
    name: 'Alta de Coimbra',
    subtitle: 'Universidade e muralhas antigas',
    owner: 'Ana de Avis',
    status: 'owned',
    color: '#2f8f52',
    center: [-8.4266, 40.2094],
    firstConqueror: 'Ana, Primeira do Nome',
    honor: 720
  },
  {
    id: 'se-velha',
    name: 'Sé Velha',
    subtitle: 'Distrito de pedra e sinos',
    owner: 'Casa Mondego',
    status: 'rival',
    color: '#9e2f32',
    center: [-8.4284, 40.2083],
    firstConqueror: 'Martim, Primeiro do Nome',
    honor: 530
  },
  {
    id: 'baixa',
    name: 'Baixa do Mondego',
    subtitle: 'Mercados, ruas estreitas e pontes',
    owner: 'Território Neutro',
    status: 'neutral',
    color: '#d0a83f',
    center: [-8.4315, 40.2071],
    firstConqueror: 'Por reclamar',
    honor: 460
  },
  {
    id: 'jardim',
    name: 'Jardim do Reino',
    subtitle: 'Bosques urbanos e trilhos',
    owner: 'Os Guardiões',
    status: 'guild',
    color: '#237b74',
    center: [-8.4226, 40.2054],
    firstConqueror: 'Leonor, Primeira do Nome',
    honor: 390
  },
  {
    id: 'santa-clara',
    name: 'Santa Clara',
    subtitle: 'Margem sul e vigia da ponte',
    owner: 'Território Neutro',
    status: 'neutral',
    color: '#7860b3',
    center: [-8.4332, 40.2018],
    firstConqueror: 'Por reclamar',
    honor: 410
  }
];

export const territoryGeojson: FeatureCollection<Polygon, Territory> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: territories[0],
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-8.4315, 40.2106],
          [-8.4307, 40.2118],
          [-8.4292, 40.2128],
          [-8.4269, 40.2133],
          [-8.4240, 40.2129],
          [-8.4220, 40.2116],
          [-8.4218, 40.2102],
          [-8.4226, 40.2087],
          [-8.4243, 40.2075],
          [-8.4264, 40.2068],
          [-8.4288, 40.2070],
          [-8.4306, 40.2084],
          [-8.4315, 40.2106]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: territories[1],
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-8.4331, 40.2087],
          [-8.4321, 40.2099],
          [-8.4305, 40.2107],
          [-8.4285, 40.2105],
          [-8.4263, 40.2095],
          [-8.4259, 40.2079],
          [-8.4268, 40.2064],
          [-8.4286, 40.2055],
          [-8.4305, 40.2056],
          [-8.4323, 40.2065],
          [-8.4330, 40.2077],
          [-8.4331, 40.2087]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: territories[2],
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-8.4372, 40.2080],
          [-8.4355, 40.2095],
          [-8.4332, 40.2100],
          [-8.4311, 40.2087],
          [-8.4297, 40.2067],
          [-8.4294, 40.2048],
          [-8.4309, 40.2032],
          [-8.4334, 40.2027],
          [-8.4360, 40.2033],
          [-8.4375, 40.2048],
          [-8.4381, 40.2065],
          [-8.4372, 40.2080]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: territories[3],
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-8.4272, 40.2065],
          [-8.4257, 40.2075],
          [-8.4234, 40.2081],
          [-8.4211, 40.2075],
          [-8.4194, 40.2059],
          [-8.4191, 40.2042],
          [-8.4202, 40.2025],
          [-8.4222, 40.2017],
          [-8.4246, 40.2019],
          [-8.4268, 40.2032],
          [-8.4278, 40.2048],
          [-8.4272, 40.2065]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: territories[4],
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-8.4392, 40.2038],
          [-8.4370, 40.2046],
          [-8.4344, 40.2041],
          [-8.4323, 40.2031],
          [-8.4313, 40.2013],
          [-8.4322, 40.1994],
          [-8.4344, 40.1984],
          [-8.4367, 40.1985],
          [-8.4389, 40.1996],
          [-8.4401, 40.2014],
          [-8.4399, 40.2028],
          [-8.4392, 40.2038]
        ]]
      }
    }
  ]
};

export const expeditionRoute: FeatureCollection<LineString> = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'LineString',
      coordinates: [
        [-8.4326, 40.2032],
        [-8.4310, 40.2051],
        [-8.4296, 40.2063],
        [-8.4284, 40.2080],
        [-8.4267, 40.2095],
        [-8.4247, 40.2111]
      ]
    }
  }]
};

export const routeStops: FeatureCollection<Point, { order: number }> = {
  type: 'FeatureCollection',
  features: [
    [-8.4326, 40.2032],
    [-8.4296, 40.2063],
    [-8.4267, 40.2095],
    [-8.4247, 40.2111]
  ].map((coordinates, index) => ({
    type: 'Feature',
    properties: { order: index + 1 },
    geometry: { type: 'Point', coordinates }
  }))
};

const landmarks = [
  {
    id: 'alta-castle',
    name: 'Alta de Coimbra',
    kind: 'castle',
    coordinates: [-8.4266, 40.2094],
    scale: 1.06
  },
  {
    id: 'se-cathedral',
    name: 'Sé Velha',
    kind: 'cathedral',
    coordinates: [-8.42845, 40.20835],
    scale: 0.98
  },
  {
    id: 'baixa-market',
    name: 'Mercado da Baixa',
    kind: 'market',
    coordinates: [-8.4311, 40.2069],
    scale: 0.94
  },
  {
    id: 'guild-garden',
    name: 'Jardim do Reino',
    kind: 'guild',
    coordinates: [-8.4226, 40.2054],
    scale: 0.92
  }
] satisfies Array<{
  id: string;
  name: string;
  kind: LandmarkKind;
  coordinates: [number, number];
  scale: number;
}>;

export const landmarkGeojson: FeatureCollection<Point, Landmark> = {
  type: 'FeatureCollection',
  features: landmarks.map((landmark, index) => ({
    type: 'Feature',
    properties: {
      id: landmark.id,
      name: landmark.name,
      kind: landmark.kind,
      icon: `mk-bubble-${landmark.kind}`,
      scale: landmark.scale,
      sort: index
    },
    geometry: {
      type: 'Point',
      coordinates: landmark.coordinates
    }
  }))
};

const medievalProps = [
  { id: 'alta-castle', kind: 'castle', coordinates: [-8.4266, 40.20945], scale: 1.18, rotate: -8 },
  { id: 'se-cathedral', kind: 'cathedral', coordinates: [-8.42845, 40.20835], scale: 1.08, rotate: 6 },
  { id: 'university-tower', kind: 'tower', coordinates: [-8.42535, 40.21035], scale: 0.96, rotate: -12 },
  { id: 'north-watch', kind: 'tower', coordinates: [-8.4294, 40.2101], scale: 0.88, rotate: 10 },
  { id: 'baixa-market', kind: 'market', coordinates: [-8.4311, 40.2069], scale: 1.02, rotate: -6 },
  { id: 'river-gate', kind: 'tower', coordinates: [-8.43185, 40.20555], scale: 0.82, rotate: 12 },
  { id: 'guild-hall', kind: 'house-b', coordinates: [-8.42425, 40.20705], scale: 1.0, rotate: -4 },
  { id: 'santa-clara-keep', kind: 'castle', coordinates: [-8.4349, 40.2015], scale: 1.0, rotate: 8 },

  { id: 'demo-village-1', kind: 'house-a', coordinates: [-8.42705, 40.20805], scale: 0.82, rotate: -8 },
  { id: 'demo-village-2', kind: 'house-b', coordinates: [-8.42625, 40.20812], scale: 0.86, rotate: 6 },
  { id: 'demo-village-3', kind: 'market', coordinates: [-8.42555, 40.20782], scale: 0.82, rotate: -3 },
  { id: 'demo-village-4', kind: 'house-a', coordinates: [-8.42755, 40.20755], scale: 0.76, rotate: 12 },
  { id: 'demo-village-5', kind: 'house-b', coordinates: [-8.42645, 40.20735], scale: 0.78, rotate: -12 },
  { id: 'demo-village-6', kind: 'tower', coordinates: [-8.42525, 40.20722], scale: 0.74, rotate: 5 },
  { id: 'demo-village-7', kind: 'house-a', coordinates: [-8.42805, 40.20825], scale: 0.72, rotate: -15 },
  { id: 'demo-village-8', kind: 'tree', coordinates: [-8.42475, 40.20775], scale: 0.68, rotate: 7 },
  { id: 'demo-village-9', kind: 'house-b', coordinates: [-8.4272, 40.20695], scale: 0.7, rotate: 9 },
  { id: 'demo-village-10', kind: 'house-a', coordinates: [-8.42575, 40.20685], scale: 0.72, rotate: -5 },

  { id: 'house-alta-1', kind: 'house-a', coordinates: [-8.42755, 40.2099], scale: 0.72, rotate: -14 },
  { id: 'house-alta-2', kind: 'house-b', coordinates: [-8.42605, 40.2089], scale: 0.74, rotate: 7 },
  { id: 'house-alta-3', kind: 'house-a', coordinates: [-8.42515, 40.20975], scale: 0.68, rotate: 10 },
  { id: 'house-alta-4', kind: 'house-b', coordinates: [-8.4279, 40.21065], scale: 0.7, rotate: -4 },
  { id: 'house-se-1', kind: 'house-a', coordinates: [-8.42925, 40.20775], scale: 0.7, rotate: 12 },
  { id: 'house-se-2', kind: 'house-b', coordinates: [-8.42765, 40.2074], scale: 0.68, rotate: -10 },
  { id: 'house-se-3', kind: 'house-a', coordinates: [-8.4301, 40.20875], scale: 0.72, rotate: 4 },
  { id: 'house-baixa-1', kind: 'house-b', coordinates: [-8.43205, 40.20745], scale: 0.72, rotate: -8 },
  { id: 'house-baixa-2', kind: 'house-a', coordinates: [-8.43285, 40.2067], scale: 0.68, rotate: 13 },
  { id: 'house-baixa-3', kind: 'house-a', coordinates: [-8.43045, 40.20585], scale: 0.66, rotate: -16 },
  { id: 'house-baixa-4', kind: 'house-b', coordinates: [-8.43335, 40.20555], scale: 0.7, rotate: 2 },
  { id: 'house-river-1', kind: 'house-a', coordinates: [-8.42915, 40.20495], scale: 0.64, rotate: 9 },
  { id: 'house-river-2', kind: 'house-b', coordinates: [-8.4282, 40.20575], scale: 0.66, rotate: -7 },
  { id: 'house-south-1', kind: 'house-a', coordinates: [-8.4338, 40.20255], scale: 0.66, rotate: -12 },
  { id: 'house-south-2', kind: 'house-b', coordinates: [-8.43605, 40.20195], scale: 0.7, rotate: 6 },

  { id: 'wood-1', kind: 'tree', coordinates: [-8.4235, 40.2062], scale: 0.75, rotate: -8 },
  { id: 'wood-2', kind: 'tree', coordinates: [-8.42255, 40.20565], scale: 0.82, rotate: 12 },
  { id: 'wood-3', kind: 'tree', coordinates: [-8.42435, 40.2052], scale: 0.72, rotate: 5 },
  { id: 'wood-4', kind: 'tree', coordinates: [-8.42155, 40.20475], scale: 0.78, rotate: -14 },
  { id: 'wood-5', kind: 'tree', coordinates: [-8.4231, 40.20375], scale: 0.68, rotate: 9 },
  { id: 'wood-6', kind: 'tree', coordinates: [-8.42525, 40.20435], scale: 0.7, rotate: -2 },
  { id: 'wood-7', kind: 'tree', coordinates: [-8.4209, 40.20605], scale: 0.64, rotate: 4 },

  { id: 'roadside-1', kind: 'house-a', coordinates: [-8.4248, 40.21115], scale: 0.62, rotate: -10 },
  { id: 'roadside-2', kind: 'house-b', coordinates: [-8.42385, 40.21035], scale: 0.66, rotate: 8 },
  { id: 'roadside-3', kind: 'house-a', coordinates: [-8.4268, 40.20665], scale: 0.64, rotate: 15 },
  { id: 'roadside-4', kind: 'market', coordinates: [-8.43025, 40.2097], scale: 0.78, rotate: -3 },
  { id: 'roadside-5', kind: 'tower', coordinates: [-8.4351, 40.2042], scale: 0.72, rotate: 8 },
  { id: 'roadside-6', kind: 'house-b', coordinates: [-8.4341, 40.20455], scale: 0.66, rotate: -8 }
] satisfies Array<{
  id: string;
  kind: MedievalPropKind;
  coordinates: [number, number];
  scale: number;
  rotate: number;
}>;

export const medievalPropsGeojson: FeatureCollection<Point, MedievalProp> = {
  type: 'FeatureCollection',
  features: medievalProps.map((prop, index) => ({
    type: 'Feature',
    properties: {
      id: prop.id,
      kind: prop.kind,
      icon: `mk-${prop.kind}`,
      scale: prop.scale,
      rotate: prop.rotate,
      sort: index
    },
    geometry: {
      type: 'Point',
      coordinates: prop.coordinates
    }
  }))
};

export const medievalLayerRules = [
  { osm: 'building + render_height >= 18', asset: 'torre senhorial' },
  { osm: 'building + area grande', asset: 'castelo ou muralha' },
  { osm: 'park/landcover=wood', asset: 'floresta densa' },
  { osm: 'amenity=place_of_worship', asset: 'catedral' },
  { osm: 'water/waterway', asset: 'rio pintado dramático' }
];

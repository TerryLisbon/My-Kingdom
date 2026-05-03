# My Kingdom

Protótipo mobile-first de um jogo de conquistas medievais sobre mapa real.

## Stack inicial

- React + Vite para iterar depressa.
- MapLibre GL JS para renderizar mapas WebGL com tiles vetoriais.
- OpenStreetMap como fonte de dados geográficos.
- OpenFreeMap como tile/style provider gratuito para protótipo.

## Decisão de mapa

Para MVP, a melhor rota é `MapLibre + OSM + OpenFreeMap`.

Google Maps é forte para pesquisa, Places e navegação, mas não é a melhor base para um jogo com uma camada visual pesada: o pricing é pay-as-you-go, há limites/quotas por SKU, e a liberdade estética é menor. OSM é diferente: os dados são abertos, mas os servidores públicos de tiles do projeto não são uma CDN gratuita para apps comerciais ou de volume alto.

Arquitetura recomendada:

1. Protótipo: OpenFreeMap styles/tiles + MapLibre.
2. Beta pequeno: MapTiler/Stadia/Thunderforest/Jawg ou OpenFreeMap com fallback.
3. Produção: Protomaps PMTiles, OpenMapTiles self-hosted, ou fornecedor pago com contrato.

## Medieval layer

O protótipo já trata o “reino” como uma camada separada:

- polígonos GeoJSON de territórios;
- marcadores/brasões por território;
- rota de expedição;
- estilo medieval aplicado ao basemap;
- cidade densa em 3D/2.5D a partir dos edifícios reais do OSM, com massa terracota e pedra quente;
- bolhas grandes para landmarks especiais, como castelo, catedral, mercado e guilda;
- botão para ligar/desligar as áreas de território sem desligar o mapa.

As cores dos territórios no protótipo significam:

- verde: território do jogador;
- vermelho: território rival;
- dourado/laranja: território neutro;
- verde escuro/azulado: território da guilda/aliança.

Depois, esta camada pode passar a ser gerada por regras sobre OSM:

- edifícios grandes -> castelos;
- edifícios altos -> torres;
- parques/bosques -> florestas;
- igrejas/catedrais -> edifícios religiosos;
- rios -> água dramática/pintada.

## Comandos

```bash
npm install
npm run dev
npm run build
```

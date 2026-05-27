// 初始化地图，以中国为中心
const map = L.map('map', {
  center: [35.0, 105.0],
  zoom: 4,
  zoomControl: true
});

// CartoDB Voyager 底图（免费，暖色调，中文地名）
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO',
  maxZoom: 18
}).addTo(map);

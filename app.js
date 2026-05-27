// 初始化地图，以中国为中心
const map = L.map('map', {
  center: [35.0, 105.0],
  zoom: 4,
  zoomControl: true
});

// CartoDB Voyager 底图（免费，暖色调，中文地名）
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
  subdomains: 'abcd',
  maxZoom: 18
}).addTo(map);

// 地点数据（扩展时在此数组添加新对象即可）
const locations = [
  {
    name: "三亚",
    lat: 18.2528,
    lng: 109.5119,
    date: "2024年夏",
    story: "story1",
    image: "images/sanya.jpg"
  },
  {
    name: "北京",
    lat: 39.9042,
    lng: 116.4074,
    date: "待填写",
    story: "待填写",
    image: "images/placeholder.jpg"
  },
  {
    name: "上海",
    lat: 31.2304,
    lng: 121.4737,
    date: "待填写",
    story: "待填写",
    image: "images/placeholder.jpg"
  },
  {
    name: "成都",
    lat: 30.5728,
    lng: 104.0668,
    date: "待填写",
    story: "待填写",
    image: "images/placeholder.jpg"
  },
  {
    name: "西藏",
    lat: 29.6500,
    lng: 91.1000,
    date: "待填写",
    story: "待填写",
    image: "images/placeholder.jpg"
  }
];

// 自定义小太阳图标
const sunIcon = L.divIcon({
  html: '<div class="sun-marker">☀</div>',
  className: '',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20]
});

// 在地图上添加所有标记
locations.forEach(loc => {
  L.marker([loc.lat, loc.lng], { icon: sunIcon })
    .addTo(map);
});

// 自动缩放地图以包含所有标记
const bounds = L.latLngBounds(locations.map(loc => [loc.lat, loc.lng]));
map.fitBounds(bounds, { padding: [60, 60] });

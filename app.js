// ── 卡片元素引用 + 函数（不依赖 map，放最前）──
const card = document.getElementById('story-card');
const cardImage = document.getElementById('card-image');
const cardName = document.getElementById('card-name');
const cardDate = document.getElementById('card-date');
const cardStory = document.getElementById('card-story');
const cardClose = document.getElementById('card-close');

function showCard(loc) {
  cardImage.src = loc.image;
  cardImage.onerror = () => { cardImage.src = 'images/placeholder.jpg'; };
  cardName.textContent = loc.name;
  cardDate.textContent = loc.date;
  cardStory.textContent = loc.story;
  card.classList.add('visible');
}

function hideCard() {
  card.classList.remove('visible');
}

cardClose.addEventListener('click', hideCard);

// ── 地图初始化 ──
const map = L.map('map', {
  center: [35.0, 105.0],
  zoom: 4,
  zoomControl: true
});

L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
  subdomains: 'abcd',
  maxZoom: 18
}).addTo(map);

// 点击地图空白处关闭卡片（map 初始化之后才能调用）
map.on('click', hideCard);

// ── 地点数据 ──
const locations = [
  { name: "三亚", lat: 18.2528, lng: 109.5119, date: "2024年夏", story: "story1", image: "images/sanya.jpg" },
  { name: "北京", lat: 39.9042, lng: 116.4074, date: "待填写", story: "待填写", image: "images/placeholder.jpg" },
  { name: "上海", lat: 31.2304, lng: 121.4737, date: "待填写", story: "待填写", image: "images/placeholder.jpg" },
  { name: "成都", lat: 30.5728, lng: 104.0668, date: "待填写", story: "待填写", image: "images/placeholder.jpg" },
  { name: "西藏", lat: 29.6500, lng: 91.1000, date: "待填写", story: "待填写", image: "images/placeholder.jpg" }
];

// ── 自定义小太阳图标 ──
const sunIcon = L.divIcon({
  html: '<div class="sun-marker">☀</div>',
  className: '',
  iconSize: [40, 40],
  iconAnchor: [20, 20]
});

// ── 添加标记 ──
locations.forEach(loc => {
  L.marker([loc.lat, loc.lng], { icon: sunIcon })
    .addTo(map)
    .on('click', (e) => {
      L.DomEvent.stopPropagation(e);
      showCard(loc);
    });
});

// ── 自动缩放到包含所有标记 ──
const bounds = L.latLngBounds(locations.map(loc => [loc.lat, loc.lng]));
map.fitBounds(bounds, { padding: [60, 60] });

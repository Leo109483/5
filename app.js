const places = [
  {
    id: 1,
    name: 'Le Jules Verne',
    type: 'restaurant',
    category: '餐厅',
    lat: 48.8584,
    lng: 2.2945,
    price: '€€€€',
    hours: '12:00-14:30 / 19:00-22:00',
    description: '位于埃菲尔铁塔旁的高端法式餐厅，适合纪念日用餐。',
    address: 'Avenue Gustave Eiffel, 75007 Paris'
  },
  {
    id: 2,
    name: 'Café de Flore',
    type: 'restaurant',
    category: '餐厅',
    lat: 48.8544,
    lng: 2.3325,
    price: '€€',
    hours: '07:30-23:00',
    description: '巴黎知名老牌咖啡馆，适合品咖啡和看人来人往。',
    address: '172 Boulevard Saint-Germain, 75006 Paris'
  },
  {
    id: 3,
    name: 'Harry’s Bar',
    type: 'bar',
    category: '酒吧',
    lat: 48.8708,
    lng: 2.3326,
    price: '€€€',
    hours: '17:00-01:00',
    description: '经典鸡尾酒与复古氛围，适合夜晚放松。',
    address: '5 Rue Daunou, 75002 Paris'
  },
  {
    id: 4,
    name: 'Le Comptoir du Relais',
    type: 'restaurant',
    category: '餐厅',
    lat: 48.8537,
    lng: 2.3448,
    price: '€€',
    hours: '12:00-14:30 / 19:00-22:30',
    description: '受欢迎的法国小酒馆，适合尝试地道法式菜。',
    address: "9 Carrefour de l'Odéon, 75006 Paris"
  },
  {
    id: 5,
    name: 'Le Baratin',
    type: 'bar',
    category: '酒吧',
    lat: 48.8536,
    lng: 2.3422,
    price: '€€',
    hours: '18:00-23:30',
    description: '充满当地气息的小酒馆，适合与朋友共饮。',
    address: '3 Rue Jouye-Rouve, 75020 Paris'
  },
  {
    id: 6,
    name: '埃菲尔铁塔',
    type: 'attraction',
    category: '热门景区',
    lat: 48.8584,
    lng: 2.2945,
    price: '€25.5',
    hours: '09:30-23:45',
    description: '巴黎地标，建议提前预约并避开高峰时段。',
    address: 'Champ de Mars, 75007 Paris'
  },
  {
    id: 7,
    name: '卢浮宫',
    type: 'museum',
    category: '博物馆',
    lat: 48.8606,
    lng: 2.3376,
    price: '€22',
    hours: '09:00-18:00',
    description: '世界闻名的艺术殿堂，收藏大量古典与现代艺术品。',
    address: 'Rue de Rivoli, 75001 Paris'
  },
  {
    id: 8,
    name: '巴黎圣母院',
    type: 'attraction',
    category: '热门景区',
    lat: 48.8530,
    lng: 2.3499,
    price: '€13',
    hours: '08:00-18:45',
    description: '哥特式建筑代表作，适合早晨前往避人潮。',
    address: '6 Parvis Notre-Dame, 75004 Paris'
  },
  {
    id: 9,
    name: '奥赛博物馆',
    type: 'museum',
    category: '博物馆',
    lat: 48.8600,
    lng: 2.3266,
    price: '€16',
    hours: '09:30-18:30',
    description: '以印象派艺术闻名，适合艺术爱好者。',
    address: '1 Rue de la Legion d'Honneur, 75007 Paris'
  }
];

const categoryLabels = {
  restaurant: '餐厅',
  bar: '酒吧',
  attraction: '热门景区',
  museum: '博物馆'
};

const map = L.map('map').setView([48.8566, 2.3522], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const markers = [];

function createMarker(place) {
  const icon = L.divIcon({
    className: 'custom-marker',
    html: `<div style="background:${place.type === 'restaurant' ? '#f59e0b' : place.type === 'bar' ? '#8b5cf6' : '#38bdf8'};width:14px;height:14px;border-radius:50%;border:2px solid white;"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });

  const marker = L.marker([place.lat, place.lng], { icon }).addTo(map);
  marker.on('click', () => showDetails(place));
  return marker;
}

function renderPlaces(filtered) {
  const list = document.getElementById('placeList');
  const resultCount = document.getElementById('resultCount');
  list.innerHTML = '';
  resultCount.textContent = filtered.length;

  if (!filtered.length) {
    list.innerHTML = '<p class="meta">没有找到符合条件的地点。</p>';
    return;
  }

  filtered.forEach((place) => {
    const item = document.createElement('div');
    item.className = 'place-item';
    item.innerHTML = `
      <h3>${place.name}</h3>
      <p class="meta">${place.category} · ${place.price}</p>
      <p class="meta">${place.address}</p>
      <span class="tag">${place.hours}</span>
    `;
    item.addEventListener('click', () => showDetails(place));
    list.appendChild(item);
  });
}

function showDetails(place) {
  const detailCard = document.getElementById('detailCard');
  detailCard.classList.remove('hidden');
  detailCard.innerHTML = `
    <h3>${place.name}</h3>
    <p><strong>类型：</strong>${place.category}</p>
    <p><strong>价格：</strong>${place.price}</p>
    <p><strong>营业时间：</strong>${place.hours}</p>
    <p><strong>地址：</strong>${place.address}</p>
    <p>${place.description}</p>
  `;
  map.setView([place.lat, place.lng], 15);
}

let userMarker = null;
let routeLayer = null;

function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(new Error(err.message || 'Unable to get your location')),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

const ROUTING_BASE = 'https://routing.openstreetmap.de/routed-foot/route/v1/foot';

async function fetchRoute(origin, dest) {
  const url = `${ROUTING_BASE}/${origin.lng},${origin.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson&steps=true`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Could not reach the routing service');
  const json = await res.json();
  if (json.code !== 'Ok' || !json.routes || !json.routes.length) throw new Error('No walking route found');
  const route = json.routes[0];
  return route;
}

function clearRoute() {
  if (routeLayer) {
    map.removeLayer(routeLayer);
    routeLayer = null;
  }
}

function showRouteOnMap(route) {
  clearRoute();
  const geojson = route.geometry;
  routeLayer = L.geoJSON(geojson, {
    style: { color: '#c8a951', weight: 5, opacity: 0.9 }
  }).addTo(map);
  const coords = geojson.coordinates.map(([lng, lat]) => [lat, lng]);
  map.fitBounds(coords);
}

function renderRouteDetails(route) {
  const distKm = (route.distance / 1000).toFixed(1);
  const mins = Math.round(route.duration / 60);
  const steps = route.legs && route.legs[0] && route.legs[0].steps ? route.legs[0].steps : [];
  const ol = document.createElement('ol');
  ol.className = 'meta';
  steps.forEach((s) => {
    const li = document.createElement('li');
    li.style.marginBottom = '6px';
    li.textContent = `${s.maneuver.instruction || s.name || 'Walk'} — ${Math.round(s.distance)} m`;
    ol.appendChild(li);
  });
  return `\n    <p class="meta">${distKm} km · ${mins} min 步行</p>\n  ` + ol.outerHTML;
}

// enhance showDetails to include directions button and route display
const originalShowDetails = showDetails;
function showDetails(place) {
  const detailCard = document.getElementById('detailCard');
  detailCard.classList.remove('hidden');
  detailCard.innerHTML = `
    <h3>${place.name}</h3>
    <p><strong>类型：</strong>${place.category}</p>
    <p><strong>价格：</strong>${place.price}</p>
    <p><strong>营业时间：</strong>${place.hours}</p>
    <p><strong>地址：</strong>${place.address}</p>
    <p>${place.description}</p>
    <div style="margin-top:10px; display:flex; gap:8px;">
      <button id="routeBtn" class="tag">从我的位置步行前往</button>
      <a id="googleBtn" class="tag" href="https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}&travelmode=walking" target="_blank" rel="noreferrer">使用 Google 地图</a>
    </div>
    <div id="routeInfo" style="margin-top:12px"></div>
  `;
  map.setView([place.lat, place.lng], 15);

  document.getElementById('routeBtn').addEventListener('click', async () => {
    const info = document.getElementById('routeInfo');
    info.textContent = '定位中...';
    try {
      const userLoc = await getCurrentLocation();
      if (userMarker) map.removeLayer(userMarker);
      userMarker = L.marker([userLoc.lat, userLoc.lng], { title: 'Your location' }).addTo(map);
      const route = await fetchRoute(userLoc, { lat: place.lat, lng: place.lng });
      showRouteOnMap(route);
      info.innerHTML = renderRouteDetails(route);
    } catch (err) {
      info.textContent = '无法获取路线：' + err.message;
    }
  });
}

function applyFilters() {
  const searchValue = document.getElementById('searchInput').value.trim().toLowerCase();
  const categoryValue = document.getElementById('categoryFilter').value;

  const filtered = places.filter((place) => {
    const matchesSearch = !searchValue || [place.name, place.category, place.address, place.description].some((value) => value.toLowerCase().includes(searchValue));
    const matchesCategory = categoryValue === 'all' || place.type === categoryValue;
    return matchesSearch && matchesCategory;
  });

  renderPlaces(filtered);
}

markers.forEach((marker) => map.removeLayer(marker));
places.forEach((place) => {
  const marker = createMarker(place);
  markers.push(marker);
});

renderPlaces(places);
showDetails(places[0]);

document.getElementById('searchInput').addEventListener('input', applyFilters);
document.getElementById('categoryFilter').addEventListener('change', applyFilters);

// ============================================================================
// DATA LAYER - In-memory storage (no localStorage/sessionStorage)
// ============================================================================

let appState = {
  currentUser: 'Amit Singh',
  currentView: 'map',
  runningSession: null,
  territories: [
    {
      id: 1,
      name: 'Sarovar Park',
      owner: 'Amit Singh',
      color: '#F39C12',
      icon: 'diya',
      area: 2500,
      lat: 22.3072,
      lng: 73.1812,
      contested: false
    },
    {
      id: 2,
      name: 'Central Cricket Ground',
      owner: 'Priya Patel',
      color: '#27AE60',
      icon: 'rangoli',
      area: 1800,
      lat: 22.2970,
      lng: 73.1920,
      contested: false
    }
  ],
  users: [
    {
      username: 'Amit Singh',
      avatar: 'Hanuman',
      avatarEmoji: '🐒',
      teams: ['Vadodara Warriors'],
      badges: ['Diwali Defender'],
      zones_held: [1],
      total_distance: 4.2,
      battles_won: 0
    },
    {
      username: 'Priya Patel',
      avatar: 'Arjuna',
      avatarEmoji: '🏹',
      teams: ['Gujarat Runners'],
      badges: ['Holi Capturer'],
      zones_held: [2],
      total_distance: 2.8,
      battles_won: 0
    },
    {
      username: 'Raj Kumar',
      avatar: 'Bhima',
      avatarEmoji: '💪',
      teams: ['Vadodara Warriors'],
      badges: ['Kumbh Mela Conqueror'],
      zones_held: [],
      total_distance: 8.5,
      battles_won: 2
    }
  ],
  runs: [
    {
      user: 'Amit Singh',
      date: '2025-11-09',
      distance_km: 4.2,
      duration_min: 30,
      captured_zones: [1]
    },
    {
      user: 'Priya Patel',
      date: '2025-11-08',
      distance_km: 2.8,
      duration_min: 20,
      captured_zones: [2]
    }
  ],
  events: [
    {
      id: 1,
      title: 'Diwali Territory Challenge',
      date: '2025-11-12',
      description: 'Capture the most zones during Diwali week!',
      icon: '🪔'
    },
    {
      id: 2,
      title: 'Holi Color Run',
      date: '2025-03-14',
      description: 'Join the community for a vibrant run celebration',
      icon: '🎨'
    }
  ],
  messages: [
    {
      author: 'Raj Kumar',
      text: 'Great run today! Who wants to challenge for Central Park?',
      timestamp: '2025-11-09 14:30'
    },
    {
      author: 'Priya Patel',
      text: 'Looking forward to the Diwali challenge! Let\'s team up!',
      timestamp: '2025-11-09 13:15'
    }
  ],
  badges: [
    { name: 'Diwali Defender', icon: '🪔', description: 'Defended territory during Diwali' },
    { name: 'Holi Capturer', icon: '🎨', description: 'Captured zones during Holi festival' },
    { name: 'Kumbh Mela Conqueror', icon: '🛕', description: 'Won multiple territory battles' },
    { name: 'Navratri Runner', icon: '💃', description: 'Completed 9 consecutive days of runs' },
    { name: 'Ganesh Guardian', icon: '🐘', description: 'Protected team territories' }
  ],
  avatars: [
    { name: 'Hanuman', emoji: '🐒' },
    { name: 'Arjuna', emoji: '🏹' },
    { name: 'Bhima', emoji: '💪' },
    { name: 'Krishna', emoji: '🎵' },
    { name: 'Durga', emoji: '🦁' },
    { name: 'Shiva', emoji: '🔱' },
    { name: 'Lakshmi', emoji: '🪷' },
    { name: 'Ganesha', emoji: '🐘' }
  ],
  teams: [
    { name: 'Vadodara Warriors', members: 12, zones: 5 },
    { name: 'Gujarat Runners', members: 8, zones: 3 },
    { name: 'Ahmedabad Sprinters', members: 15, zones: 7 }
  ]
};

// ============================================================================
// MAP LAYER
// ============================================================================

let mainMap = null;
let runMap = null;
let markers = [];

function initializeMap() {
  if (mainMap) return;

  // Center on Vadodara, Gujarat, India
  mainMap = L.map('map').setView([22.3072, 73.1812], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(mainMap);

  renderTerritories();
}

function renderTerritories() {
  // Clear existing markers
  markers.forEach(m => mainMap.removeLayer(m));
  markers = [];

  appState.territories.forEach(territory => {
    const iconEmoji = territory.icon === 'diya' ? '🪔' : 
                      territory.icon === 'rangoli' ? '🌸' : '🛕';
    
    const customIcon = L.divIcon({
      html: `<div style="font-size: 32px;">${iconEmoji}</div>`,
      className: 'territory-marker',
      iconSize: [40, 40]
    });

    const marker = L.marker([territory.lat, territory.lng], { icon: customIcon })
      .addTo(mainMap);

    // Create circle to represent territory
    const circle = L.circle([territory.lat, territory.lng], {
      color: territory.color,
      fillColor: territory.color,
      fillOpacity: 0.3,
      radius: Math.sqrt(territory.area) * 2
    }).addTo(mainMap);

    const popupContent = `
      <div style="padding: 8px;">
        <h3 style="margin: 0 0 8px 0;">${iconEmoji} ${territory.name}</h3>
        <p style="margin: 4px 0;"><strong>Owner:</strong> ${territory.owner}</p>
        <p style="margin: 4px 0;"><strong>Area:</strong> ${territory.area} sqm</p>
        ${territory.contested ? '<p style="color: #FF5459; font-weight: bold;">⚔️ CONTESTED</p>' : ''}
      </div>
    `;

    marker.bindPopup(popupContent);
    circle.bindPopup(popupContent);

    markers.push(marker);
    markers.push(circle);
  });

  updateMapStats();
}

function updateMapStats() {
  const totalZones = appState.territories.length;
  const contestedZones = appState.territories.filter(t => t.contested).length;
  
  document.getElementById('total-zones').textContent = totalZones;
  document.getElementById('contested-zones').textContent = contestedZones;
}

// ============================================================================
// RUN TRACKING LAYER
// ============================================================================

let runTimer = null;
let runStartTime = null;
let runDistance = 0;
let runPath = [];

function startRun() {
  runStartTime = Date.now();
  runDistance = 0;
  runPath = [];
  
  document.getElementById('start-run-btn').style.display = 'none';
  document.getElementById('stop-run-btn').style.display = 'block';
  document.getElementById('run-map').style.display = 'block';

  // Initialize run map
  if (!runMap) {
    runMap = L.map('run-map').setView([22.3072, 73.1812], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(runMap);
  }

  // Simulate running
  runTimer = setInterval(updateRunStats, 1000);

  appState.runningSession = {
    startTime: runStartTime,
    distance: 0,
    path: []
  };
}

function stopRun() {
  clearInterval(runTimer);
  
  document.getElementById('start-run-btn').style.display = 'block';
  document.getElementById('stop-run-btn').style.display = 'none';

  // Calculate final stats
  const duration = Math.floor((Date.now() - runStartTime) / 1000 / 60);
  const distance = runDistance;
  const capturedZones = checkZoneCapture(runPath);

  // Save run
  const newRun = {
    user: appState.currentUser,
    date: new Date().toISOString().split('T')[0],
    distance_km: distance,
    duration_min: duration,
    captured_zones: capturedZones
  };
  appState.runs.unshift(newRun);

  // Update user stats
  const user = appState.users.find(u => u.username === appState.currentUser);
  if (user) {
    user.total_distance += distance;
    user.zones_held = [...new Set([...user.zones_held, ...capturedZones])];
  }

  // Show capture modal if zones were captured
  if (capturedZones.length > 0) {
    showCaptureModal(capturedZones, distance);
    renderTerritories();
  }

  appState.runningSession = null;
  runDistance = 0;
  runPath = [];
}

function updateRunStats() {
  const elapsed = Math.floor((Date.now() - runStartTime) / 1000);
  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;
  
  // Simulate distance increase (random walking speed)
  runDistance += (Math.random() * 0.003 + 0.002);
  
  // Simulate position changes
  const newLat = 22.3072 + (Math.random() - 0.5) * 0.01;
  const newLng = 73.1812 + (Math.random() - 0.5) * 0.01;
  runPath.push([newLat, newLng]);

  // Update display
  document.getElementById('live-distance').textContent = runDistance.toFixed(2);
  document.getElementById('live-duration').textContent = 
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  document.getElementById('live-speed').textContent = 
    (runDistance / (elapsed / 3600)).toFixed(1);
  
  const zonesNearby = checkZonesNearby(newLat, newLng);
  document.getElementById('live-zones').textContent = zonesNearby;

  // Draw path on map
  if (runMap && runPath.length > 1) {
    L.polyline(runPath, { color: '#1FB8CD', weight: 4 }).addTo(runMap);
  }
}

function checkZonesNearby(lat, lng) {
  let count = 0;
  appState.territories.forEach(territory => {
    const distance = Math.sqrt(
      Math.pow(territory.lat - lat, 2) + Math.pow(territory.lng - lng, 2)
    );
    if (distance < 0.01) count++;
  });
  return count;
}

function checkZoneCapture(path) {
  const captured = [];
  appState.territories.forEach(territory => {
    path.forEach(point => {
      const distance = Math.sqrt(
        Math.pow(territory.lat - point[0], 2) + Math.pow(territory.lng - point[1], 2)
      );
      if (distance < 0.005 && !captured.includes(territory.id)) {
        captured.push(territory.id);
        territory.owner = appState.currentUser;
      }
    });
  });
  return captured;
}

function simulateDemoRun() {
  const demoDistance = 5.0;
  const demoDuration = 35;
  const capturedZones = [1];

  const newRun = {
    user: appState.currentUser,
    date: new Date().toISOString().split('T')[0],
    distance_km: demoDistance,
    duration_min: demoDuration,
    captured_zones: capturedZones
  };
  appState.runs.unshift(newRun);

  const user = appState.users.find(u => u.username === appState.currentUser);
  if (user) {
    user.total_distance += demoDistance;
    user.zones_held = [...new Set([...user.zones_held, ...capturedZones])];
  }

  // Update territory ownership
  capturedZones.forEach(zoneId => {
    const zone = appState.territories.find(t => t.id === zoneId);
    if (zone && zone.owner !== appState.currentUser) {
      zone.contested = true;
      showBattleModal(zone);
    } else if (zone) {
      zone.owner = appState.currentUser;
    }
  });

  showCaptureModal(capturedZones, demoDistance);
  renderTerritories();
  renderProfile();
}

// ============================================================================
// LEADERBOARD LAYER
// ============================================================================

function renderLeaderboard(category = 'territory') {
  const container = document.getElementById('leaderboard-content');
  container.innerHTML = '';

  let sortedUsers = [...appState.users];
  
  if (category === 'territory') {
    sortedUsers.sort((a, b) => b.zones_held.length - a.zones_held.length);
  } else if (category === 'distance') {
    sortedUsers.sort((a, b) => b.total_distance - a.total_distance);
  } else if (category === 'battles') {
    sortedUsers.sort((a, b) => b.battles_won - a.battles_won);
  }

  sortedUsers.forEach((user, index) => {
    const rank = index + 1;
    let rankClass = '';
    if (rank === 1) rankClass = 'gold';
    else if (rank === 2) rankClass = 'silver';
    else if (rank === 3) rankClass = 'bronze';

    let score = '';
    if (category === 'territory') {
      score = `${user.zones_held.length} zones`;
    } else if (category === 'distance') {
      score = `${user.total_distance.toFixed(1)} km`;
    } else if (category === 'battles') {
      score = `${user.battles_won} wins`;
    }

    const item = document.createElement('div');
    item.className = 'leaderboard-item slide-in';
    item.innerHTML = `
      <div class="rank ${rankClass}">#${rank}</div>
      <div class="player-info">
        <div class="player-name">${user.avatarEmoji} ${user.username}</div>
        <div class="player-team">${user.teams.join(', ')}</div>
      </div>
      <div class="score">${score}</div>
    `;
    container.appendChild(item);
  });
}

// ============================================================================
// COMMUNITY LAYER
// ============================================================================

function renderCommunity() {
  renderEvents();
  renderTeams();
  renderMessages();
}

function renderEvents() {
  const container = document.getElementById('events-list');
  container.innerHTML = '';

  appState.events.forEach(event => {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <div class="event-title">${event.icon} ${event.title}</div>
      <div class="event-date">📅 ${event.date}</div>
      <p style="margin-top: 8px; font-size: 14px;">${event.description}</p>
    `;
    container.appendChild(card);
  });
}

function renderTeams() {
  const container = document.getElementById('teams-list');
  container.innerHTML = '';

  appState.teams.forEach(team => {
    const card = document.createElement('div');
    card.className = 'team-card';
    card.innerHTML = `
      <div class="team-name">🛡️ ${team.name}</div>
      <div class="team-members">👥 ${team.members} members • 🗺️ ${team.zones} zones</div>
    `;
    container.appendChild(card);
  });
}

function renderMessages() {
  const container = document.getElementById('message-list');
  container.innerHTML = '';

  appState.messages.forEach(msg => {
    const message = document.createElement('div');
    message.className = 'message';
    message.innerHTML = `
      <div class="message-author">${msg.author}</div>
      <div class="message-text">${msg.text}</div>
    `;
    container.appendChild(message);
  });

  // Scroll to bottom
  container.scrollTop = container.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById('message-input');
  const text = input.value.trim();
  
  if (text) {
    appState.messages.push({
      author: appState.currentUser,
      text: text,
      timestamp: new Date().toLocaleString()
    });
    input.value = '';
    renderMessages();
  }
}

// ============================================================================
// PROFILE LAYER
// ============================================================================

function renderProfile() {
  const user = appState.users.find(u => u.username === appState.currentUser);
  if (!user) return;

  // Update header
  document.getElementById('profile-avatar').textContent = user.avatarEmoji;
  document.getElementById('profile-avatar-name').textContent = user.avatar;
  document.getElementById('profile-username').textContent = user.username;

  // Update stats
  document.getElementById('profile-zones').textContent = user.zones_held.length;
  document.getElementById('profile-distance').textContent = user.total_distance.toFixed(1);
  document.getElementById('profile-battles').textContent = user.battles_won;
  document.getElementById('profile-teams').textContent = user.teams.length;

  // Render badges
  const badgeContainer = document.getElementById('profile-badges');
  badgeContainer.innerHTML = '';
  
  user.badges.forEach(badgeName => {
    const badge = appState.badges.find(b => b.name === badgeName);
    if (badge) {
      const card = document.createElement('div');
      card.className = 'badge-card';
      card.innerHTML = `
        <div class="badge-icon">${badge.icon}</div>
        <div class="badge-name">${badge.name}</div>
      `;
      card.title = badge.description;
      badgeContainer.appendChild(card);
    }
  });

  // Render runs
  const runContainer = document.getElementById('profile-runs');
  runContainer.innerHTML = '';
  
  const userRuns = appState.runs.filter(r => r.user === appState.currentUser);
  userRuns.slice(0, 5).forEach(run => {
    const card = document.createElement('div');
    card.className = 'run-card';
    card.innerHTML = `
      <div class="run-info">
        <div class="run-date">📅 ${run.date}</div>
        <div class="run-stats">
          <span>📏 ${run.distance_km} km</span>
          <span>⏱️ ${run.duration_min} min</span>
          <span>🎯 ${run.captured_zones.length} zones</span>
        </div>
      </div>
    `;
    runContainer.appendChild(card);
  });

  // Render teams
  const teamContainer = document.getElementById('profile-teams-list');
  teamContainer.innerHTML = '';
  
  user.teams.forEach(teamName => {
    const team = appState.teams.find(t => t.name === teamName);
    if (team) {
      const card = document.createElement('div');
      card.className = 'team-card';
      card.innerHTML = `
        <div class="team-name">🛡️ ${team.name}</div>
        <div class="team-members">👥 ${team.members} members • 🗺️ ${team.zones} zones</div>
      `;
      teamContainer.appendChild(card);
    }
  });

  // Render avatar selector
  renderAvatarSelector(user.avatar);
}

function renderAvatarSelector(currentAvatar) {
  const container = document.getElementById('avatar-selector');
  container.innerHTML = '';

  appState.avatars.forEach(avatar => {
    const option = document.createElement('div');
    option.className = 'avatar-option';
    if (avatar.name === currentAvatar) {
      option.classList.add('selected');
    }
    option.textContent = avatar.emoji;
    option.title = avatar.name;
    option.onclick = () => selectAvatar(avatar);
    container.appendChild(option);
  });
}

function selectAvatar(avatar) {
  const user = appState.users.find(u => u.username === appState.currentUser);
  if (user) {
    user.avatar = avatar.name;
    user.avatarEmoji = avatar.emoji;
    renderProfile();
  }
}

// ============================================================================
// MODAL LAYER
// ============================================================================

function showBattleModal(zone) {
  const modal = document.getElementById('battle-modal');
  const content = document.getElementById('battle-content');

  const currentUser = appState.users.find(u => u.username === appState.currentUser);
  const opponent = appState.users.find(u => u.username === zone.owner);

  content.innerHTML = `
    <p style="text-align: center; margin-bottom: 20px;">
      <strong>${zone.name}</strong> is contested! Compare your stats:
    </p>
    <div class="battle-comparison">
      <div class="battle-stat">
        <span class="battle-label">Runner</span>
        <div class="battle-values">
          <span class="battle-value">${currentUser.username}</span>
          <span>vs</span>
          <span class="battle-value">${opponent.username}</span>
        </div>
      </div>
      <div class="battle-stat">
        <span class="battle-label">Total Distance</span>
        <div class="battle-values">
          <span class="battle-value ${currentUser.total_distance > opponent.total_distance ? 'winner' : ''}">
            ${currentUser.total_distance.toFixed(1)} km
          </span>
          <span>vs</span>
          <span class="battle-value ${opponent.total_distance > currentUser.total_distance ? 'winner' : ''}">
            ${opponent.total_distance.toFixed(1)} km
          </span>
        </div>
      </div>
      <div class="battle-stat">
        <span class="battle-label">Zones Controlled</span>
        <div class="battle-values">
          <span class="battle-value ${currentUser.zones_held.length > opponent.zones_held.length ? 'winner' : ''}">
            ${currentUser.zones_held.length}
          </span>
          <span>vs</span>
          <span class="battle-value ${opponent.zones_held.length > currentUser.zones_held.length ? 'winner' : ''}">
            ${opponent.zones_held.length}
          </span>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function showCaptureModal(zoneIds, distance) {
  const modal = document.getElementById('capture-modal');
  const content = document.getElementById('capture-content');

  const zones = appState.territories.filter(t => zoneIds.includes(t.id));
  const zoneNames = zones.map(z => z.name).join(', ');

  content.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 64px; margin-bottom: 16px;">🎉</div>
      <p style="font-size: 18px; margin-bottom: 12px;">
        <strong>You captured ${zoneIds.length} zone${zoneIds.length > 1 ? 's' : ''}!</strong>
      </p>
      <p style="color: var(--color-text-secondary); margin-bottom: 20px;">
        ${zoneNames}
      </p>
      <div style="background: var(--color-bg-2); padding: 16px; border-radius: 8px; margin-top: 20px;">
        <p style="font-size: 14px;">Run Stats:</p>
        <p style="font-size: 20px; font-weight: bold; color: var(--color-primary);">
          ${distance.toFixed(1)} km
        </p>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

// ============================================================================
// NAVIGATION & EVENT HANDLERS
// ============================================================================

function switchView(viewName) {
  // Hide all views
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });

  // Show selected view
  document.getElementById(`${viewName}-view`).classList.add('active');

  // Update nav tabs
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.view === viewName) {
      tab.classList.add('active');
    }
  });

  appState.currentView = viewName;

  // Initialize view-specific content
  if (viewName === 'map' && !mainMap) {
    setTimeout(initializeMap, 100);
  } else if (viewName === 'leaderboard') {
    renderLeaderboard('territory');
  } else if (viewName === 'community') {
    renderCommunity();
  } else if (viewName === 'profile') {
    renderProfile();
  }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Navigation
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      switchView(tab.dataset.view);
    });
  });

  // Run mode selector
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.run-mode').forEach(mode => mode.classList.remove('active'));
      document.getElementById(`${btn.dataset.mode}-run-mode`).classList.add('active');
    });
  });

  // Run controls
  document.getElementById('start-run-btn').addEventListener('click', startRun);
  document.getElementById('stop-run-btn').addEventListener('click', stopRun);
  document.getElementById('demo-run-btn').addEventListener('click', simulateDemoRun);

  // Leaderboard tabs
  document.querySelectorAll('.leaderboard-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.leaderboard-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderLeaderboard(tab.dataset.category);
    });
  });

  // Community
  document.getElementById('send-message-btn').addEventListener('click', sendMessage);
  document.getElementById('message-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  // Battle modal
  document.getElementById('accept-battle-btn').addEventListener('click', () => {
    const user = appState.users.find(u => u.username === appState.currentUser);
    if (user) {
      user.battles_won++;
    }
    document.getElementById('battle-modal').classList.remove('active');
    showCaptureModal([1], 0);
  });

  document.getElementById('decline-battle-btn').addEventListener('click', () => {
    document.getElementById('battle-modal').classList.remove('active');
  });

  // Capture modal
  document.getElementById('close-capture-btn').addEventListener('click', () => {
    document.getElementById('capture-modal').classList.remove('active');
  });

  // Initialize map view
  setTimeout(initializeMap, 100);

  console.log('🏃 RunZone initialized! Ready to claim territories!');
});
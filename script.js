const API = 'https://tecnico-de-sof-backend.onrender.com/api';

const FLAGS = {
  'Brasil': '🇧🇷', 'Argentina': '🇦🇷', 'Uruguai': '🇺🇾', 'Paraguai': '🇵🇾',
  'Colômbia': '🇨🇴', 'Equador': '🇪🇨', 'Portugal': '🇵🇹', 'Espanha': '🇪🇸',
  'França': '🇫🇷', 'Alemanha': '🇩🇪', 'Inglaterra': '🇬🇧', 'Holanda': '🇳🇱',
  'Bélgica': '🇧🇪', 'Croácia': '🇭🇷', 'Suíça': '🇨🇭', 'Suécia': '🇸🇪',
  'Noruega': '🇳🇴', 'Áustria': '🇦🇹', 'Escócia': '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'Turquia': '🇹🇷',
  'México': '🇲🇽', 'Estados Unidos': '🇺🇸', 'Canadá': '🇨🇦', 'Panamá': '🇵🇦',
  'Japão': '🇯🇵', 'Coreia do Sul': '🇰🇷', 'Arábia Saudita': '🇸🇦', 'Irã': '🇮🇷',
  'Austrália': '🇦🇺', 'Catar': '🇶🇦', 'Iraque': '🇮🇶', 'Senegal': '🇸🇳',
  'Costa do Marfim': '🇨🇮', 'Gana': '🇬🇭', 'Egito': '🇪🇬', 'Marrocos': '🇲🇦',
  'Tunísia': '🇹🇳', 'Argélia': '🇩🇿', 'África do Sul': '🇿🇦', 'Cabo Verde': '🇨🇻',
  'Nova Zelândia': '🇳🇿', 'Curaçao': '🇨🇼', 'Haiti': '🇭🇹', 'Jordânia': '🇯🇴',
  'Uzbequistão': '🇺🇿', 'Bósnia e Herzegovina': '🇧🇦',
  'República Democrática do Congo': '🇨🇩', 'Tchéquia': '🇨🇿',
};

function getFlag(teamName) { return FLAGS[teamName] || '🏳️'; }

const FORMATIONS = {
  '4-3-3': {
    label: '4-3-3', positions: [
      { id: 'gk', label: 'GOL', x: 50, y: 88, role: 'goleiro' },
      { id: 'lb', label: 'LE', x: 18, y: 70, role: 'lateral' },
      { id: 'cb1', label: 'ZAG', x: 38, y: 72, role: 'zagueiro' },
      { id: 'cb2', label: 'ZAG', x: 62, y: 72, role: 'zagueiro' },
      { id: 'rb', label: 'LD', x: 82, y: 70, role: 'lateral' },
      { id: 'cm1', label: 'MC', x: 30, y: 48, role: 'meio-campo' },
      { id: 'cm2', label: 'MC', x: 50, y: 44, role: 'meio-campo' },
      { id: 'cm3', label: 'MC', x: 70, y: 48, role: 'meio-campo' },
      { id: 'lw', label: 'PE', x: 20, y: 22, role: 'atacante' },
      { id: 'st', label: 'CA', x: 50, y: 18, role: 'atacante' },
      { id: 'rw', label: 'PD', x: 80, y: 22, role: 'atacante' },
    ]
  },
  '4-4-2': {
    label: '4-4-2', positions: [
      { id: 'gk', label: 'GOL', x: 50, y: 88, role: 'goleiro' },
      { id: 'lb', label: 'LE', x: 18, y: 70, role: 'lateral' },
      { id: 'cb1', label: 'ZAG', x: 38, y: 72, role: 'zagueiro' },
      { id: 'cb2', label: 'ZAG', x: 62, y: 72, role: 'zagueiro' },
      { id: 'rb', label: 'LD', x: 82, y: 70, role: 'lateral' },
      { id: 'lm', label: 'ME', x: 18, y: 44, role: 'meio-campo' },
      { id: 'cm1', label: 'MC', x: 40, y: 46, role: 'meio-campo' },
      { id: 'cm2', label: 'MC', x: 60, y: 46, role: 'meio-campo' },
      { id: 'rm', label: 'MD', x: 82, y: 44, role: 'meio-campo' },
      { id: 'st1', label: 'CA', x: 38, y: 18, role: 'atacante' },
      { id: 'st2', label: 'CA', x: 62, y: 18, role: 'atacante' },
    ]
  },
  '3-5-2': {
    label: '3-5-2', positions: [
      { id: 'gk', label: 'GOL', x: 50, y: 88, role: 'goleiro' },
      { id: 'cb1', label: 'ZAG', x: 25, y: 72, role: 'zagueiro' },
      { id: 'cb2', label: 'ZAG', x: 50, y: 74, role: 'zagueiro' },
      { id: 'cb3', label: 'ZAG', x: 75, y: 72, role: 'zagueiro' },
      { id: 'lm', label: 'ME', x: 14, y: 44, role: 'meio-campo' },
      { id: 'cm1', label: 'MC', x: 35, y: 46, role: 'meio-campo' },
      { id: 'cm2', label: 'MC', x: 50, y: 42, role: 'meio-campo' },
      { id: 'cm3', label: 'MC', x: 65, y: 46, role: 'meio-campo' },
      { id: 'rm', label: 'MD', x: 86, y: 44, role: 'meio-campo' },
      { id: 'st1', label: 'CA', x: 38, y: 18, role: 'atacante' },
      { id: 'st2', label: 'CA', x: 62, y: 18, role: 'atacante' },
    ]
  },
  '4-2-3-1': {
    label: '4-2-3-1', positions: [
      { id: 'gk', label: 'GOL', x: 50, y: 88, role: 'goleiro' },
      { id: 'lb', label: 'LE', x: 18, y: 70, role: 'lateral' },
      { id: 'cb1', label: 'ZAG', x: 38, y: 72, role: 'zagueiro' },
      { id: 'cb2', label: 'ZAG', x: 62, y: 72, role: 'zagueiro' },
      { id: 'rb', label: 'LD', x: 82, y: 70, role: 'lateral' },
      { id: 'cdm1', label: 'VOL', x: 35, y: 50, role: 'meio-campo' },
      { id: 'cdm2', label: 'VOL', x: 65, y: 50, role: 'meio-campo' },
      { id: 'lw', label: 'PE', x: 18, y: 30, role: 'atacante' },
      { id: 'cam', label: 'MAC', x: 50, y: 32, role: 'meio-campo' },
      { id: 'rw', label: 'PD', x: 82, y: 30, role: 'atacante' },
      { id: 'st', label: 'CA', x: 50, y: 16, role: 'atacante' },
    ]
  },
  '3-4-3': {
    label: '3-4-3', positions: [
      { id: 'gk', label: 'GOL', x: 50, y: 88, role: 'goleiro' },
      { id: 'cb1', label: 'ZAG', x: 25, y: 72, role: 'zagueiro' },
      { id: 'cb2', label: 'ZAG', x: 50, y: 74, role: 'zagueiro' },
      { id: 'cb3', label: 'ZAG', x: 75, y: 72, role: 'zagueiro' },
      { id: 'lm', label: 'ME', x: 14, y: 48, role: 'meio-campo' },
      { id: 'cm1', label: 'MC', x: 40, y: 46, role: 'meio-campo' },
      { id: 'cm2', label: 'MC', x: 60, y: 46, role: 'meio-campo' },
      { id: 'rm', label: 'MD', x: 86, y: 48, role: 'meio-campo' },
      { id: 'lw', label: 'PE', x: 20, y: 22, role: 'atacante' },
      { id: 'st', label: 'CA', x: 50, y: 18, role: 'atacante' },
      { id: 'rw', label: 'PD', x: 80, y: 22, role: 'atacante' },
    ]
  },
};

let teams = [];
let players = [];
let squad = {};
let currentTeam = '';
let currentFormation = '4-3-3';
let selectedSlotId = null;
let currentFilter = 'all';
let draggedPlayer = null;

function getPlayerRole(position) {
  const p = position.toLowerCase();
  if (p.includes('goleiro') || p.includes('goal') || p.includes('goalkeeper')) return 'goleiro';
  if (p.includes('zagueiro') || p.includes('defensa') || p.includes('defensor') || p.includes('central') || p.includes('cb') || p.includes('centre-back') || p.includes('center-back')) return 'zagueiro';
  if (p.includes('lateral') || p.includes('full') || p.includes('wing-back') || p.includes('fb') || p.includes('rb') || p.includes('lb')) return 'lateral';
  if (p.includes('meio') || p.includes('midfield') || p.includes('volante') || p.includes('meia') || p.includes('mid') || p.includes('cm') || p.includes('cdm') || p.includes('cam')) return 'meio-campo';
  return 'atacante';
}

function positionMatchesRole(role, playerPosition) {
  const p = playerPosition.toLowerCase();
  switch (role) {
    case 'goleiro': return p.includes('goleiro') || p.includes('goal') || p.includes('goalkeeper');
    case 'zagueiro': return p.includes('zagueiro') || p.includes('defensa') || p.includes('defensor') || p.includes('central') || p.includes('cb') || p.includes('centre-back') || p.includes('center-back');
    case 'lateral': return p.includes('lateral') || p.includes('full') || p.includes('wing-back') || p.includes('fb') || p.includes('rb') || p.includes('lb');
    case 'meio-campo': return p.includes('meio') || p.includes('midfield') || p.includes('volante') || p.includes('meia') || p.includes('mid') || p.includes('cm') || p.includes('cdm') || p.includes('cam');
    case 'atacante': return p.includes('atacante') || p.includes('forward') || p.includes('ponta') || p.includes('winger') || p.includes('striker') || p.includes('lw') || p.includes('rw') || p.includes('st') || p.includes('cf');
    default: return true;
  }
}

function positionFilter(player) {
  const p = player.position.toLowerCase();
  if (currentFilter === 'all') return true;
  if (currentFilter === 'goleiro') return p.includes('goleiro') || p.includes('goal');
  if (currentFilter === 'zagueiro') return p.includes('zagueiro') || p.includes('defensa') || p.includes('defensor') || p.includes('central') || p.includes('cb');
  if (currentFilter === 'lateral') return p.includes('lateral') || p.includes('full') || p.includes('wing-back');
  if (currentFilter === 'meio-campo') return p.includes('meio') || p.includes('midfield') || p.includes('volante') || p.includes('meia') || p.includes('mid');
  if (currentFilter === 'atacante') return p.includes('atacante') || p.includes('forward') || p.includes('ponta') || p.includes('winger') || p.includes('striker');
  return true;
}

function renderPlayerList() {
  const $list = $('#player-list');
  $list.empty();

  if (players.length === 0) {
    $list.append('<div class="no-players">Carregando jogadores...</div>');
    return;
  }

  const filtered = players.filter(p => positionFilter(p));

  if (filtered.length === 0) {
    $list.append('<div class="no-players">Nenhum jogador encontrado</div>');
    return;
  }

  filtered.forEach(p => {
    const assigned = Object.values(squad).some(s => s && s.name === p.name);
    const fallbackSvg = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22><rect fill=%22%230d2b18%22 width=%2240%22 height=%2240%22/><text x=%2220%22 y=%2226%22 text-anchor=%22middle%22 fill=%22%237aad8a%22 font-size=%2216%22>?</text></svg>`;
    const $card = $(`
      <div class="player-card${assigned ? ' selected' : ''}" draggable="true" data-name="${p.name}">
        <img src="${p.imageUrl || fallbackSvg}" alt="${p.name}" loading="lazy" onerror="this.src='${fallbackSvg}'">
        <div class="info">
          <div class="name">${p.name}</div>
          <div class="position">${p.position}</div>
        </div>
        <span class="pos-badge">${assigned ? '✓' : '+'}</span>
      </div>
    `);

    $card.on('click', () => {
      if (assigned) { removePlayerFromSquad(p.name); }
      else { autoAssignPlayer(p); }
      renderPlayerList();
      renderPitch();
    });

    $card.on('dragstart', (e) => {
      draggedPlayer = p;
      e.originalEvent.dataTransfer.effectAllowed = 'move';
      e.originalEvent.dataTransfer.setData('text/plain', p.name);
      $card.addClass('dragging');
    });
    $card.on('dragend', () => { $card.removeClass('dragging'); });

    $list.append($card);
  });
}

function renderPitch() {
  const $container = $('#positions-container');
  $container.empty();

  const formation = FORMATIONS[currentFormation];
  if (!formation) return;

  formation.positions.forEach(pos => {
    const player = squad[pos.id];
    const fallbackSvg = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 50 50%22><rect fill=%22%230d2b18%22 width=%2250%22 height=%2250%22/><text x=%2225%22 y=%2230%22 text-anchor=%22middle%22 fill=%22%237aad8a%22 font-size=%2218%22>${pos.label}</text></svg>`;

    const $slot = $(`
      <div class="pos-slot${player ? ' filled' : ''}" data-slot-id="${pos.id}" data-role="${pos.role}" style="left:${pos.x}%;top:${pos.y}%">
        <div class="slot-circle">
          ${player
        ? `<img src="${player.imageUrl || fallbackSvg}" alt="${player.name}" onerror="this.src='${fallbackSvg}'">`
        : `<span class="slot-label">${pos.label}</span>`
      }
        </div>
        ${player ? `<div class="slot-name">${player.name.split(' ').pop()}</div>` : ''}
      </div>
    `);

    $slot.on('click', () => {
      if (player) {
        removePlayerFromSquad(player.name);
        renderPitch(); renderPlayerList();
      } else {
        openPlayerModal(pos);
      }
    });

    $slot.on('dragover', (e) => {
      e.preventDefault();
      e.originalEvent.dataTransfer.dropEffect = 'move';
      if (!player) $slot.addClass('drag-over');
    });
    $slot.on('dragleave', () => $slot.removeClass('drag-over'));
    $slot.on('drop', (e) => {
      e.preventDefault();
      $slot.removeClass('drag-over');
      if (!player && draggedPlayer) {
        const alreadyAssigned = Object.values(squad).some(s => s && s.name === draggedPlayer.name);
        if (alreadyAssigned) removePlayerFromSquad(draggedPlayer.name);
        squad[pos.id] = draggedPlayer;
        draggedPlayer = null;
        renderPitch(); renderPlayerList();
      }
    });

    $container.append($slot);
  });
}

function openPlayerModal(pos) {
  selectedSlotId = pos.id;
  const candidates = players.filter(p => positionMatchesRole(pos.role, p.position));
  const alreadyAssigned = new Set(Object.values(squad).map(p => p?.name));
  const available = candidates.filter(p => !alreadyAssigned.has(p.name));
  const fallbackSvg = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22><rect fill=%22%230d2b18%22 width=%2240%22 height=%2240%22/><text x=%2220%22 y=%2226%22 text-anchor=%22middle%22 fill=%22%237aad8a%22 font-size=%2216%22>?</text></svg>`;

  const $modal = $(`
    <div id="player-modal" class="open">
      <div class="modal-content">
        <span class="close-modal">&times;</span>
        <h3>Escolher ${pos.label}</h3>
        ${available.length === 0
      ? '<div class="no-players">Nenhum jogador disponível para esta posição</div>'
      : available.map(p => `
            <div class="player-option" data-name="${p.name}">
              <img src="${p.imageUrl || fallbackSvg}" alt="${p.name}" loading="lazy" onerror="this.src='${fallbackSvg}'">
              <div class="info">
                <div class="name">${p.name}</div>
                <div class="position">${p.position}</div>
              </div>
            </div>
          `).join('')
    }
      </div>
    </div>
  `);

  $modal.find('.close-modal').on('click', () => $modal.remove());
  $modal.on('click', (e) => { if (e.target.id === 'player-modal') $modal.remove(); });
  $modal.find('.player-option').on('click', function () {
    const name = $(this).data('name');
    const player = players.find(p => p.name === name);
    if (player) {
      const alreadyAssigned = Object.values(squad).some(s => s && s.name === player.name);
      if (alreadyAssigned) removePlayerFromSquad(player.name);
      squad[selectedSlotId] = player;
      $modal.remove();
      renderPitch(); renderPlayerList();
    }
  });
  $('body').append($modal);
}

function removePlayerFromSquad(name) {
  for (const key in squad) {
    if (squad[key] && squad[key].name === name) delete squad[key];
  }
}

function autoAssignPlayer(player) {
  const alreadyAssigned = Object.values(squad).some(p => p && p.name === player.name);
  if (alreadyAssigned) return;
  const formation = FORMATIONS[currentFormation];
  if (!formation) return;
  const role = getPlayerRole(player.position);
  const emptySlot = formation.positions.find(p => p.role === role && !squad[p.id]);
  if (emptySlot) { squad[emptySlot.id] = player; return; }
  const anyEmpty = formation.positions.find(p => !squad[p.id]);
  if (anyEmpty) squad[anyEmpty.id] = player;
}

function loadPlayersForTeam(teamName) {
  currentTeam = teamName;
  squad = {};
  $('#panel-title').text(getFlag(teamName) + ' ' + teamName);
  players = [];
  renderPlayerList();
  renderPitch();

  $.get(API + '/teams/' + encodeURIComponent(teamName), function (data) {
    if (Array.isArray(data)) players = data;
    renderPlayerList();
    renderPitch();
  }).fail(function () {
    players = [];
    $('#player-list').html('<div class="no-players" style="color:#e74c3c;">Erro ao carregar jogadores</div>');
    renderPitch();
  });
}

function init() {
  $.get(API + '/teams', function (data) {
    if (data && data.teams) {
      teams = data.teams;
      const $select = $('#team-select');
      $select.empty();
      teams.forEach(t => $select.append(`<option value="${t}">${getFlag(t)} ${t}</option>`));
      currentTeam = teams[0];
      $select.val(currentTeam);
      loadPlayersForTeam(currentTeam);
    }
  }).fail(function () {
    $('#player-list').html('<div class="no-players" style="color:#e74c3c;">Erro ao conectar com o servidor</div>');
  });

  $('#team-select').on('change', function () { loadPlayersForTeam($(this).val()); });

  const $formSelect = $('#formation');
  $formSelect.empty();
  Object.entries(FORMATIONS).forEach(([key, f]) => $formSelect.append(`<option value="${key}">${f.label}</option>`));
  $formSelect.val(currentFormation);
  $formSelect.on('change', function () {
    currentFormation = $(this).val();
    squad = {};
    renderPitch(); renderPlayerList();
  });

  $('#clearBtn').on('click', function () { squad = {}; renderPitch(); renderPlayerList(); });

  $('.filter-btn').on('click', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    currentFilter = $(this).data('filter');
    renderPlayerList();
  });
}

$(function () { init(); });

// ── EXPORT PNG (canvas) ────────────────────────────────────────────────────
$('#exportBtn').on('click', () => $('#export-modal').addClass('open'));
$('#closeExport').on('click', () => $('#export-modal').removeClass('open'));
$('#export-modal').on('click', function (e) { if (e.target === this) $(this).removeClass('open'); });

function buildExportCanvas() {
  const W = 400, H = 620;
  const c = document.createElement('canvas');
  c.width = W * 2; c.height = H * 2;
  const ctx = c.getContext('2d');
  ctx.scale(2, 2);

  // bg
  ctx.fillStyle = '#040f08';
  ctx.fillRect(0, 0, W, 44);
  ctx.fillStyle = '#f0c040';
  ctx.font = '500 15px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🛋️  TÉCNICO DE SOFÁ', W / 2, 20);
  ctx.fillStyle = '#7aad8a';
  ctx.font = '400 10px Inter, sans-serif';
  ctx.fillText(`${getFlag(currentTeam)} ${currentTeam}  ·  ${currentFormation}`, W / 2, 36);

  // pitch bg
  const PX = 10, PY = 52, PW = W - 20, PH = H - 62;
  ctx.save();
  roundRect(ctx, PX, PY, PW, PH, 10);
  ctx.fillStyle = '#1a6b3a';
  ctx.fill();
  ctx.clip();

  // stripes
  for (let i = 0; i < PH; i += 54) {
    ctx.fillStyle = i % 108 === 0 ? 'rgba(0,0,0,0.05)' : 'transparent';
    ctx.fillRect(PX, PY + i, PW, 54);
  }

  // lines
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PX, PY + PH / 2); ctx.lineTo(PX + PW, PY + PH / 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(PX + PW / 2, PY + PH / 2, 46, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  // border
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 2;
  roundRect(ctx, PX, PY, PW, PH, 10);
  ctx.stroke();

  // slots
  const formation = FORMATIONS[currentFormation];
  formation.positions.forEach(pos => {
    const player = squad[pos.id];
    const cx = PX + (pos.x / 100) * PW;
    const cy = PY + (pos.y / 100) * PH;
    const r = 22;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fill();

    if (player) {
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = '#f0c040';
      ctx.font = 'bold 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(player.name.split(' ').pop().slice(0, 10), cx, cy - 4);

      ctx.fillStyle = '#7aad8a';
      ctx.font = '400 8px Inter, sans-serif';
      ctx.fillText(player.position.slice(0, 12), cx, cy + 7);
    } else {
      ctx.setLineDash([3, 2]);
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.font = 'bold 9px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pos.label, cx, cy);
    }
  });

  // footer
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(0, H - 16, W, 16);
  ctx.fillStyle = '#7aad8a';
  ctx.font = '400 8px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('tecnicodesofa.app', W / 2, H - 8);

  return c;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function showToast(msg) {
  const $t = $('#toast');
  $t.text(msg).addClass('show');
  setTimeout(() => $t.removeClass('show'), 3000);
}

$('#saveFilePng').on('click', () => {
  const canvas = buildExportCanvas();
  const a = document.createElement('a');
  a.download = `escalacao-${currentTeam.replace(/[^\w]/g, '_')}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  $('#export-modal').removeClass('open');
  showToast('✅ PNG salvo!');
});

$('#copyClipboard').on('click', () => {
  buildExportCanvas().toBlob(async blob => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      showToast('📋 Copiado para área de transferência!');
    } catch {
      showToast('⚠️ Use "Baixar PNG" — navegador não suporta cópia direta de imagem.');
    }
    $('#export-modal').removeClass('open');
  });
});

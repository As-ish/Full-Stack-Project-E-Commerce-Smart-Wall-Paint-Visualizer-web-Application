// ============================================================
//  PaintViz — Dashboard Logic (Paint Visualizer)
// ============================================================

// Auth guard
if (!Auth.isLoggedIn()) window.location.href = 'login.html';

// Set welcome message
(function() {
  var user = Auth.getUser();
  if (user) document.getElementById('welcomeUser').textContent = '\u{1F44B} ' + user.name;
})();

// ── COLOR PALETTE DATA ──────────────────────────────────────
var COLORS = [
  // Neutrals
  { name: 'Pearl White',   hex: '#F5F0EA', cat: 'neutral' },
  { name: 'Off White',     hex: '#FFFDF7', cat: 'neutral' },
  { name: 'Warm Ivory',    hex: '#E8DCC8', cat: 'neutral' },
  { name: 'Cream',         hex: '#FFFACD', cat: 'neutral' },
  { name: 'Soft Linen',    hex: '#D4C5B0', cat: 'neutral' },
  { name: 'Beige',         hex: '#F5F5DC', cat: 'neutral' },
  { name: 'Greige',        hex: '#C4B39A', cat: 'neutral' },
  { name: 'Stone Gray',    hex: '#8E8E8E', cat: 'neutral' },
  { name: 'Charcoal',      hex: '#3D3D3D', cat: 'neutral' },
  { name: 'Slate',         hex: '#4A5568', cat: 'neutral' },
  // Warm
  { name: 'Coral',         hex: '#FC8181', cat: 'warm' },
  { name: 'Blush Pink',    hex: '#FEB2B2', cat: 'warm' },
  { name: 'Peach',         hex: '#FBD38D', cat: 'warm' },
  { name: 'Amber',         hex: '#F6AD55', cat: 'warm' },
  { name: 'Warm Orange',   hex: '#ED8936', cat: 'warm' },
  { name: 'Terracotta',    hex: '#C05621', cat: 'warm' },
  { name: 'Rust',          hex: '#9C4221', cat: 'warm' },
  { name: 'Honey',         hex: '#D69E2E', cat: 'warm' },
  // Cool
  { name: 'Sky Blue',      hex: '#90CDF4', cat: 'cool' },
  { name: 'Ocean Blue',    hex: '#2B6CB0', cat: 'cool' },
  { name: 'Navy',          hex: '#1A365D', cat: 'cool' },
  { name: 'Mint',          hex: '#9AE6B4', cat: 'cool' },
  { name: 'Sage',          hex: '#68D391', cat: 'cool' },
  { name: 'Teal',          hex: '#319795', cat: 'cool' },
  { name: 'Forest',        hex: '#276749', cat: 'cool' },
  { name: 'Steel Blue',    hex: '#4299E1', cat: 'cool' },
  // Bold
  { name: 'Violet',        hex: '#6C63FF', cat: 'bold' },
  { name: 'Deep Purple',   hex: '#553C9A', cat: 'bold' },
  { name: 'Burgundy',      hex: '#702459', cat: 'bold' },
  { name: 'Magenta',       hex: '#B83280', cat: 'bold' },
  { name: 'Electric Blue', hex: '#3182CE', cat: 'bold' },
  { name: 'Emerald',       hex: '#25855A', cat: 'bold' },
  { name: 'Crimson',       hex: '#C53030', cat: 'bold' },
  // Pastel
  { name: 'Pastel Pink',   hex: '#FED7E2', cat: 'pastel' },
  { name: 'Pastel Blue',   hex: '#BEE3F8', cat: 'pastel' },
  { name: 'Pastel Green',  hex: '#C6F6D5', cat: 'pastel' },
  { name: 'Pastel Yellow', hex: '#FEFCBF', cat: 'pastel' },
  { name: 'Pastel Purple', hex: '#E9D8FD', cat: 'pastel' },
  { name: 'Pastel Orange', hex: '#FEEBC8', cat: 'pastel' },
  { name: 'Pastel Teal',   hex: '#B2F5EA', cat: 'pastel' }
];

// ── STATE ────────────────────────────────────────────────────
var selectedColor   = '#6C63FF';
var selectedWall    = 'back';
var currentRoomType = 'living_room';

var wallColors = {
  back:    '#E8E0D5',
  left:    '#D4C8BC',
  right:   '#D4C8BC',
  floor:   '#8B7355',
  ceiling: '#F5F0EA'
};

var canvas = document.getElementById('roomCanvas');
var ctx    = canvas.getContext('2d');

// ── PALETTE RENDER ───────────────────────────────────────────
function renderPalette(cat) {
  var list = (cat === 'all') ? COLORS : COLORS.filter(function(c) { return c.cat === cat; });
  var html = '';
  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    html += '<div class="color-swatch" style="background:' + c.hex + '" title="' + c.name + ' (' + c.hex + ')" onclick="selectColor(\'' + c.hex + '\',this)"></div>';
  }
  document.getElementById('colorsGrid').innerHTML = html;
}

function filterColors(cat, btn) {
  var btns = document.querySelectorAll('.room-type-btn');
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
  btn.classList.add('active');
  renderPalette(cat);
}

function selectColor(hex, el) {
  var swatches = document.querySelectorAll('.color-swatch');
  for (var i = 0; i < swatches.length; i++) swatches[i].classList.remove('selected');
  if (el) el.classList.add('selected');
  selectedColor = hex;
  document.getElementById('customColorPicker').value = hex;
  document.getElementById('customColorHex').value = hex;
  applyColorToWall(selectedWall, hex);
}

// Custom color
document.getElementById('customColorPicker').addEventListener('input', function() {
  var hex = this.value;
  document.getElementById('customColorHex').value = hex;
  selectedColor = hex;
  applyColorToWall(selectedWall, hex);
});

function applyCustomColorBtn() {
  var hex = document.getElementById('customColorHex').value.trim();
  if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
    selectedColor = hex;
    document.getElementById('customColorPicker').value = hex;
    applyColorToWall(selectedWall, hex);
  } else {
    showToast('Enter a valid hex color like #FF5733', 'error');
  }
}

// ── WALL SELECTION ───────────────────────────────────────────
function selectWall(wall, btn) {
  var btns = document.querySelectorAll('.wall-btn');
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
  if (btn) btn.classList.add('active');
  selectedWall = wall;
}

function applyColorToWall(wall, hex) {
  wallColors[wall] = hex;
  var el = document.getElementById('preview-' + wall);
  if (el) el.style.background = hex;
  drawRoom();
  updateAppliedColors();
}

function syncWallPreviews() {
  var keys = Object.keys(wallColors);
  for (var i = 0; i < keys.length; i++) {
    var el = document.getElementById('preview-' + keys[i]);
    if (el) el.style.background = wallColors[keys[i]];
  }
}

// ── CANVAS CLICK TO PAINT ────────────────────────────────────
function handleCanvasClick(e) {
  var rect = canvas.getBoundingClientRect();
  var x = (e.clientX - rect.left) * (canvas.width / rect.width);
  var y = (e.clientY - rect.top)  * (canvas.height / rect.height);
  var wall = detectWall(x, y);
  if (wall) {
    applyColorToWall(wall, selectedColor);
    var btns = document.querySelectorAll('.wall-btn');
    for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
    var btn = document.querySelector('.wall-btn[data-wall="' + wall + '"]');
    if (btn) btn.classList.add('active');
    selectedWall = wall;
  }
}

function detectWall(x, y) {
  var W = canvas.width, H = canvas.height;
  var vtlY = H * 0.14, vblY = H * 0.73;
  var vtlX = W * 0.27, vtrX = W * 0.73;
  if (y < vtlY + 20) return 'ceiling';
  if (y > vblY + 10) return 'floor';
  if (x < vtlX + 10) return 'left';
  if (x > vtrX - 10) return 'right';
  return 'back';
}

// ── ROOM DRAWING ─────────────────────────────────────────────
function drawRoom() {
  var W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  var m = 36;
  // Outer corners
  var TL  = {x: m,     y: m};
  var TR  = {x: W - m, y: m};
  var BL  = {x: m,     y: H - m};
  var BR  = {x: W - m, y: H - m};
  // Inner (vanishing) corners
  var VTL = {x: W * 0.27, y: H * 0.14};
  var VTR = {x: W * 0.73, y: H * 0.14};
  var VBL = {x: W * 0.27, y: H * 0.73};
  var VBR = {x: W * 0.73, y: H * 0.73};

  // Ceiling
  fillPoly(ctx, [TL, TR, VTR, VTL], wallColors.ceiling);
  var cg = ctx.createLinearGradient(0, TL.y, 0, VTL.y);
  cg.addColorStop(0, 'rgba(0,0,0,0.1)');
  cg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = cg;
  ctx.fill();

  // Back wall
  fillPoly(ctx, [VTL, VTR, VBR, VBL], wallColors.back);

  // Left wall (gradient for depth)
  polyPath(ctx, [TL, VTL, VBL, BL]);
  var lgL = ctx.createLinearGradient(TL.x, 0, VTL.x, 0);
  lgL.addColorStop(0, shadeHex(wallColors.left, -0.22));
  lgL.addColorStop(1, wallColors.left);
  ctx.fillStyle = lgL;
  ctx.fill();

  // Right wall (gradient)
  polyPath(ctx, [VTR, TR, BR, VBR]);
  var lgR = ctx.createLinearGradient(VTR.x, 0, TR.x, 0);
  lgR.addColorStop(0, wallColors.right);
  lgR.addColorStop(1, shadeHex(wallColors.right, -0.16));
  ctx.fillStyle = lgR;
  ctx.fill();

  // Floor (gradient)
  polyPath(ctx, [VBL, VBR, BR, BL]);
  var lgF = ctx.createLinearGradient(0, VBL.y, 0, BL.y);
  lgF.addColorStop(0, wallColors.floor);
  lgF.addColorStop(1, shadeHex(wallColors.floor, -0.18));
  ctx.fillStyle = lgF;
  ctx.fill();

  // Structural edges
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 1.5;
  var edges = [
    [TL,TR],[TR,BR],[BR,BL],[BL,TL],
    [VTL,VTR],[VTR,VBR],[VBR,VBL],[VBL,VTL],
    [TL,VTL],[TR,VTR],[BL,VBL],[BR,VBR]
  ];
  for (var i = 0; i < edges.length; i++) {
    ctx.beginPath();
    ctx.moveTo(edges[i][0].x, edges[i][0].y);
    ctx.lineTo(edges[i][1].x, edges[i][1].y);
    ctx.stroke();
  }

  // Furniture
  drawFurniture(W, H);

  // Faint labels
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.font = '11px Segoe UI';
  ctx.textAlign = 'center';
  ctx.fillText('Back Wall', W * 0.5, H * 0.44);
  ctx.fillText('Left',      W * 0.14, H * 0.46);
  ctx.fillText('Right',     W * 0.86, H * 0.46);
  ctx.fillText('Floor',     W * 0.5,  H * 0.88);
  ctx.fillText('Ceiling',   W * 0.5,  m + 14);
}

// ── Helpers ──────────────────────────────────────────────────
function fillPoly(ctx, pts, color) {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}
function polyPath(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
}

function rrect(ctx, x, y, w, h, r) {
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }
}

function shadeHex(hex, amt) {
  var r = parseInt(hex.slice(1, 3), 16);
  var g = parseInt(hex.slice(3, 5), 16);
  var b = parseInt(hex.slice(5, 7), 16);
  r = Math.max(0, Math.min(255, Math.round(r + 255 * amt)));
  g = Math.max(0, Math.min(255, Math.round(g + 255 * amt)));
  b = Math.max(0, Math.min(255, Math.round(b + 255 * amt)));
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

// ── FURNITURE ────────────────────────────────────────────────
function drawFurniture(W, H) {
  if (currentRoomType === 'living_room') {
    // Sofa
    ctx.fillStyle = '#6B5B45';
    rrect(ctx, W*0.3, H*0.56, W*0.4, H*0.11, 8); ctx.fill();
    ctx.fillStyle = '#5A4B38';
    rrect(ctx, W*0.3, H*0.56, W*0.4, H*0.045, 8); ctx.fill();
    // Cushions
    ctx.fillStyle = '#7D6B55';
    rrect(ctx, W*0.32, H*0.565, W*0.15, H*0.055, 5); ctx.fill();
    rrect(ctx, W*0.53, H*0.565, W*0.15, H*0.055, 5); ctx.fill();
    // Coffee table
    ctx.fillStyle = '#8B7355';
    ctx.fillRect(W*0.37, H*0.70, W*0.26, H*0.038);
    ctx.fillStyle = '#7A6248';
    ctx.fillRect(W*0.39, H*0.738, W*0.03, H*0.03);
    ctx.fillRect(W*0.58, H*0.738, W*0.03, H*0.03);

  } else if (currentRoomType === 'bedroom') {
    // Bed frame
    ctx.fillStyle = '#8B7355';
    ctx.fillRect(W*0.3, H*0.5, W*0.4, H*0.22);
    // Sheet
    ctx.fillStyle = '#E8DCC8';
    ctx.fillRect(W*0.31, H*0.55, W*0.38, H*0.15);
    // Pillows
    ctx.fillStyle = '#D4A0A0';
    rrect(ctx, W*0.33, H*0.56, W*0.14, H*0.08, 4); ctx.fill();
    rrect(ctx, W*0.53, H*0.56, W*0.14, H*0.08, 4); ctx.fill();
    // Headboard
    ctx.fillStyle = '#5A4B38';
    ctx.fillRect(W*0.3, H*0.44, W*0.4, H*0.07);

  } else if (currentRoomType === 'office') {
    // Desk
    ctx.fillStyle = '#8B7355';
    ctx.fillRect(W*0.24, H*0.54, W*0.52, H*0.055);
    ctx.fillStyle = '#7A6248';
    ctx.fillRect(W*0.25, H*0.595, W*0.035, H*0.1);
    ctx.fillRect(W*0.715, H*0.595, W*0.035, H*0.1);
    // Monitor
    ctx.fillStyle = '#2D3748';
    rrect(ctx, W*0.42, H*0.37, W*0.16, H*0.14, 4); ctx.fill();
    ctx.fillStyle = '#1A202C';
    rrect(ctx, W*0.44, H*0.39, W*0.12, H*0.1, 2); ctx.fill();
    // Stand
    ctx.fillStyle = '#2D3748';
    ctx.fillRect(W*0.49, H*0.51, W*0.02, H*0.035);
    ctx.fillRect(W*0.47, H*0.542, W*0.06, H*0.012);

  } else if (currentRoomType === 'kitchen') {
    // Counter
    ctx.fillStyle = '#A0AEC0';
    ctx.fillRect(W*0.26, H*0.52, W*0.48, H*0.055);
    ctx.fillStyle = '#718096';
    ctx.fillRect(W*0.26, H*0.575, W*0.48, H*0.1);
    // Cabinet doors
    ctx.fillStyle = '#CBD5E0';
    rrect(ctx, W*0.28, H*0.585, W*0.18, H*0.08, 3); ctx.fill();
    rrect(ctx, W*0.54, H*0.585, W*0.18, H*0.08, 3); ctx.fill();
    // Stove circles
    ctx.fillStyle = '#4A5568';
    ctx.beginPath(); ctx.arc(W*0.42, H*0.545, W*0.022, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(W*0.56, H*0.545, W*0.018, 0, Math.PI*2); ctx.fill();

  } else if (currentRoomType === 'bathroom') {
    // Bathtub
    ctx.fillStyle = '#EDF2F7';
    rrect(ctx, W*0.28, H*0.52, W*0.44, H*0.2, 10); ctx.fill();
    ctx.fillStyle = '#BEE3F8';
    rrect(ctx, W*0.3, H*0.54, W*0.4, H*0.15, 8); ctx.fill();
    // Faucet
    ctx.fillStyle = '#A0AEC0';
    ctx.fillRect(W*0.49, H*0.52, W*0.02, H*0.04);

  } else if (currentRoomType === 'dining_room') {
    // Table
    ctx.fillStyle = '#8B7355';
    rrect(ctx, W*0.28, H*0.52, W*0.44, H*0.08, 4); ctx.fill();
    // Legs
    ctx.fillStyle = '#7A6248';
    ctx.fillRect(W*0.3,  H*0.6,  W*0.03, H*0.1);
    ctx.fillRect(W*0.67, H*0.6,  W*0.03, H*0.1);
    // Chairs
    ctx.fillStyle = '#5A4B38';
    rrect(ctx, W*0.22, H*0.52, W*0.06, H*0.14, 3); ctx.fill();
    rrect(ctx, W*0.72, H*0.52, W*0.06, H*0.14, 3); ctx.fill();
  }
}

// ── ROOM TYPE SELECTOR ───────────────────────────────────────
function setRoomType(type, el) {
  var items = document.querySelectorAll('.sidebar-item');
  for (var i = 0; i < items.length; i++) items[i].classList.remove('active');
  el.classList.add('active');
  currentRoomType = type;
  var labels = {
    living_room: 'Living Room',
    bedroom: 'Bedroom',
    kitchen: 'Kitchen',
    bathroom: 'Bathroom',
    office: 'Office',
    dining_room: 'Dining Room'
  };
  document.getElementById('roomTypeLabel').textContent = labels[type] || type;
  drawRoom();
}

// ── APPLIED COLORS CHIPS ─────────────────────────────────────
function updateAppliedColors() {
  var names = { back: 'Back', left: 'Left', right: 'Right', floor: 'Floor', ceiling: 'Ceiling' };
  var html = '';
  var keys = Object.keys(wallColors);
  for (var i = 0; i < keys.length; i++) {
    var w = keys[i];
    html += '<button class="saved-color-chip" onclick="selectWall(\'' + w + '\', document.querySelector(\'[data-wall=' + w + ']\'))">' +
      '<div class="chip-dot" style="background:' + wallColors[w] + '"></div>' +
      '<span>' + names[w] + '</span></button>';
  }
  document.getElementById('appliedColors').innerHTML = html;
}

// ── SAVE PROJECT ─────────────────────────────────────────────
async function saveProject() {
  if (!Auth.isLoggedIn()) {
    showToast('Please login to save!', 'error');
    return;
  }
  var name  = document.getElementById('projectName').value.trim() || 'My Paint Project';
  var notes = document.getElementById('projectNotes').value.trim();
  var data  = {
    name: name,
    roomType: currentRoomType,
    walls: {
      wall1: wallColors.back,
      wall2: wallColors.left,
      wall3: wallColors.right,
      wall4: wallColors.floor,
      ceiling: wallColors.ceiling
    },
    selectedColors: Object.keys(wallColors).map(function(k) {
      return { name: k, hex: wallColors[k], brand: 'Custom' };
    }),
    notes: notes
  };
  var result = await API.createProject(data);
  if (result.success) {
    document.getElementById('saveModal').classList.add('active');
    showToast('Project saved successfully!', 'success');
  } else {
    showToast(result.message || 'Failed to save project', 'error');
  }
}

// ── DOWNLOAD ─────────────────────────────────────────────────
function downloadCanvas() {
  var link = document.createElement('a');
  link.download = 'room-design.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('Image downloaded!', 'success');
}

// ── RESET ────────────────────────────────────────────────────
function resetColors() {
  wallColors = { back: '#E8E0D5', left: '#D4C8BC', right: '#D4C8BC', floor: '#8B7355', ceiling: '#F5F0EA' };
  syncWallPreviews();
  drawRoom();
  updateAppliedColors();
  showToast('Colors reset to default', 'info');
}

// ── TOAST ────────────────────────────────────────────────────
function showToast(msg, type) {
  var c = document.getElementById('toastContainer');
  var t = document.createElement('div');
  t.className = 'toast ' + (type || 'info');
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(function() { t.remove(); }, 3500);
}

// ── INIT ─────────────────────────────────────────────────────
renderPalette('all');
syncWallPreviews();
drawRoom();
updateAppliedColors();

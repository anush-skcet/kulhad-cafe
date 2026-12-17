// Menu: edit this list to change items and prices (₹)
const MENU = [
  { id: 'masala-chai', name: 'Masala chai', cat: 'Tea', price: 30, art: 'kulhad', info: 'Ginger and cardamom, in a clay cup' },
  { id: 'lemon-tea', name: 'Lemon tea', cat: 'Tea', price: 35, art: 'glass', info: 'Light, tangy, no milk' },
  { id: 'filter-coffee', name: 'Filter coffee', cat: 'Coffee', price: 50, art: 'cup', info: 'Strong South Indian decoction' },
  { id: 'cappuccino', name: 'Cappuccino', cat: 'Coffee', price: 110, art: 'cup', info: 'Espresso with thick milk foam' },
  { id: 'cold-coffee', name: 'Cold coffee', cat: 'Coffee', price: 120, art: 'glass', info: 'Blended and chilled' },
  { id: 'samosa', name: 'Samosa (2 pieces)', cat: 'Snacks', price: 40, art: 'samosa', info: 'Potato filling, with chutney' },
  { id: 'poha', name: 'Poha', cat: 'Snacks', price: 45, art: 'bowl', info: 'Indori style, topped with sev' },
  { id: 'sandwich', name: 'Grilled sandwich', cat: 'Snacks', price: 90, art: 'samosa', info: 'Vegetables and cheese' },
  { id: 'gulab-jamun', name: 'Gulab jamun (2 pieces)', cat: 'Desserts', price: 60, art: 'bowl', info: 'Served warm' },
  { id: 'brownie', name: 'Chocolate brownie', cat: 'Desserts', price: 95, art: 'brownie', info: 'Dense and fudgy' },
];

const COLORS = { Tea: '#f7d58a', Coffee: '#d9b8a0', Snacks: '#bfdcc4', Desserts: '#f0bcb0' };
const STEAM = '<path d="M18 4q-4 4 0 8M28 3q-4 5 0 9" fill="none" stroke="#123c34" stroke-width="2.5" stroke-linecap="round"/>';
const ART = {
  kulhad: STEAM + '<path d="M11 16h26l-5 27H16z" fill="#a8432a"/><path d="M10 16h28" stroke="#7c2e1c" stroke-width="4" stroke-linecap="round"/>',
  cup: STEAM + '<path d="M9 18h26v12a13 13 0 01-26 0z" fill="#123c34"/><path d="M35 21h3a6 6 0 010 12h-4" fill="none" stroke="#123c34" stroke-width="3"/>',
  glass: '<path d="M13 12h22l-3 32H16z" fill="#fff"/><path d="M15 22h18l-2 20H17z" fill="#a8432a"/><path d="M27 24L33 3" stroke="#123c34" stroke-width="3"/>',
  samosa: '<path d="M24 8l19 32H5z" fill="#d98b1f" stroke="#9a5b0c" stroke-width="3" stroke-linejoin="round"/>',
  bowl: '<circle cx="17" cy="22" r="7" fill="#a8432a"/><circle cx="31" cy="22" r="7" fill="#c9811a"/><path d="M5 25h38a19 17 0 01-38 0z" fill="#123c34"/>',
  brownie: '<path d="M7 20l13-9 22 6v17l-13 8-22-6z" fill="#5a2e1d"/><path d="M7 20l22 6 13-9M29 26v16" fill="none" stroke="#f7d58a" stroke-width="1.5"/>',
};

const $ = (s) => document.querySelector(s);
const load = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const find = (id) => MENU.find((m) => m.id === id);

let cart = load('kulhad-cart') || {};          // { itemId: quantity }
let orders = load('kulhad-orders') || [];
let category = 'All';

function renderMenu() {
  const q = $('#search').value.trim().toLowerCase();
  const list = MENU.filter((m) => (category === 'All' || m.cat === category) && m.name.toLowerCase().includes(q));
  $('#items').innerHTML = list.map((m) => `
    <li>
      <div class="art" style="--c:${COLORS[m.cat]}"><svg viewBox="0 0 48 48" aria-hidden="true">${ART[m.art]}</svg></div>
      <div><h3>${m.name}</h3><small>${m.info}</small><span class="price">₹${m.price}</span></div>
      <button class="add" data-add="${m.id}" aria-label="Add ${m.name}">Add</button>
    </li>`).join('') || '<li class="empty">No items match. Try another word or category.</li>';
}

function renderCart() {
  const ids = Object.keys(cart).filter(find);
  const total = ids.reduce((sum, id) => sum + find(id).price * cart[id], 0);
  const count = ids.reduce((sum, id) => sum + cart[id], 0);

  $('#lines').innerHTML = ids.map((id) => {
    const m = find(id);
    return `<li><div><h3>${m.name}</h3><span class="price">₹${m.price * cart[id]}</span></div>
      <div class="qty">
        <button data-change="${id}" data-by="-1" aria-label="One less ${m.name}">−</button>
        <b>${cart[id]}</b>
        <button data-change="${id}" data-by="1" aria-label="One more ${m.name}">+</button>
      </div></li>`;
  }).join('') || '<li class="empty">Your cart is empty. Add something from the menu.</li>';

  $('#total').textContent = `₹${total}`;
  $('#count').textContent = count;
  $('#checkout').hidden = !count;
  $('#viewcart').hidden = !count || !$('#menu') || $('#menu').hidden;
  $('#viewcart').textContent = `View cart: ${count} ${count === 1 ? 'item' : 'items'}, ₹${total}`;
  save('kulhad-cart', cart);
}

function renderOrders() {
  $('#orders').innerHTML = orders.map((o, i) => `
    <article class="order">
      <div class="row"><h3>Order #${o.no}</h3><span class="price">₹${o.total}</span></div>
      <small>${esc(o.date)}, ${esc(o.type)}, for ${esc(o.customer)}</small>
      <p>${o.items.map((x) => `${x.qty} × ${esc(x.name)}`).join(', ')}${o.note ? `<small>Note: ${esc(o.note)}</small>` : ''}</p>
      <button data-reorder="${i}">Order again</button>
    </article>`).join('') || '<p class="empty">No orders yet. Your placed orders will appear here.</p>';
}

function show(view) {
  if (!['menu', 'cart', 'orders'].includes(view)) view = 'menu';
  for (const id of ['menu', 'cart', 'orders']) $('#' + id).hidden = id !== view;
  document.querySelectorAll('nav button').forEach((b) =>
    b.dataset.view === view ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  renderCart();
  renderOrders();
  scrollTo(0, 0);
}

let toastTimer;
function toast(text) {
  $('#toast').textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($('#toast').textContent = ''), 1600);
}

$('#chips').innerHTML = ['All', ...new Set(MENU.map((m) => m.cat))]
  .map((c) => `<button data-cat="${c}" aria-pressed="${c === 'All'}">${c}</button>`).join('');

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const { view, cat, add, change, by, reorder } = b.dataset;
  if (view) location.hash = view;
  if (cat) {
    category = cat;
    document.querySelectorAll('[data-cat]').forEach((c) => c.setAttribute('aria-pressed', c === b));
    renderMenu();
  }
  if (add) {
    cart[add] = Math.min((cart[add] || 0) + 1, 20);
    renderCart();
    toast(`${find(add).name} added`);
  }
  if (change) {
    cart[change] = Math.min(cart[change] + Number(by), 20);
    if (cart[change] < 1) delete cart[change];
    renderCart();
  }
  if (reorder) {
    for (const x of orders[reorder].items) if (find(x.id)) cart[x.id] = Math.min((cart[x.id] || 0) + x.qty, 20);
    location.hash = 'cart';
  }
});

$('#search').addEventListener('input', renderMenu);

$('#checkout').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const items = Object.keys(cart).filter(find).map((id) => ({ id, name: find(id).name, qty: cart[id], price: find(id).price }));
  if (!items.length) return;
  const order = {
    ...data,
    customer: data.customer.trim(),
    no: (orders[0]?.no || 100) + 1,
    date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    items,
    total: items.reduce((s, x) => s + x.price * x.qty, 0),
  };
  orders = [order, ...orders].slice(0, 30);
  save('kulhad-orders', orders);
  cart = {};
  e.target.reset();
  $('#done-text').textContent = `Order #${order.no} for ₹${order.total}. Pay at the counter.`;
  location.hash = 'orders';
  $('#done').showModal();
});

window.addEventListener('hashchange', () => show(location.hash.slice(1)));

const online = () => ($('#offline').hidden = navigator.onLine);
addEventListener('online', online);
addEventListener('offline', online);

let installEvent;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e; $('#install').hidden = false; });
$('#install').addEventListener('click', async () => {
  $('#install').hidden = true;
  await installEvent.prompt();
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');

renderMenu();
online();
show(location.hash.slice(1));

/* OfficeJok — Cart Utilities */
(function () {
  const KEY = 'oj_cart';

  function get() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }

  function save(cart) {
    localStorage.setItem(KEY, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('ojcart', { detail: cart }));
  }

  function add(item) {
    const cart = get();
    const idx = cart.findIndex(function (c) { return c.id === item.id; });
    if (idx >= 0) { cart[idx].qty += 1; }
    else { cart.push(Object.assign({}, item, { qty: 1 })); }
    save(cart);
  }

  function remove(id) {
    save(get().filter(function (c) { return c.id !== id; }));
  }

  function updateQty(id, qty) {
    if (qty <= 0) { remove(id); return; }
    const cart = get();
    const idx = cart.findIndex(function (c) { return c.id === id; });
    if (idx >= 0) { cart[idx].qty = qty; save(cart); }
  }

  function count() {
    return get().reduce(function (a, i) { return a + (i.qty || 1); }, 0);
  }

  function total() {
    return get().reduce(function (a, i) { return a + ((i.priceNum || 0) * (i.qty || 1)); }, 0);
  }

  function clear() { save([]); }

  window.OJCart = { get: get, add: add, remove: remove, updateQty: updateQty, count: count, total: total, clear: clear };
})();

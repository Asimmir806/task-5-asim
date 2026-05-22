// =============================================
// SHOPNOW — CART ENGINE (shared across pages)
// =============================================

const ShopCart = (() => {

  const STORAGE_KEY = 'shopnow_cart';

  // --- Read cart from localStorage ---
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch { return []; }
  }

  // --- Save cart to localStorage ---
  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  // --- Get total item count ---
  function getCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  // --- Add item to cart ---
  function addItem(product) {
    // product = { id, name, price, image, category }
    const cart = getCart();
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    saveCart(cart);
    updateAllBadges();
    return getCount();
  }

  // --- Remove item ---
  function removeItem(id) {
    const cart = getCart().filter(i => i.id !== id);
    saveCart(cart);
    updateAllBadges();
  }

  // --- Change qty ---
  function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart(cart);
    updateAllBadges();
  }

  // --- Clear cart ---
  function clearCart() {
    saveCart([]);
    updateAllBadges();
  }

  // --- Update all .badge elements on page ---
  function updateAllBadges() {
    const count = getCount();
    document.querySelectorAll('.cart-badge-count').forEach(el => {
      el.textContent = count;
      el.style.display = count === 0 ? 'none' : 'inline-block';
      // bounce
      el.style.transform = 'scale(1.5)';
      setTimeout(() => el.style.transform = 'scale(1)', 200);
    });
  }

  // --- Format price ---
  function fmt(n) {
    return 'Rs. ' + Number(n).toLocaleString('en-PK');
  }

  return { getCart, addItem, removeItem, changeQty, clearCart, getCount, updateAllBadges, fmt };
})();

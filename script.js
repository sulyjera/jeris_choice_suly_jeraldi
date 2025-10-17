
// Simple cart using localStorage
const CART_KEY = "jeris_cart_v1";
function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartCount(); }
function addToCart(product){
  const cart = getCart();
  const existing = cart.find(p => p.id === product.id);
  if(existing) existing.qty += 1; else cart.push({...product, qty:1});
  saveCart(cart);
  alert(product.name + " agregado al carrito");
}
function updateCartCount(){
  const cart = getCart();
  const count = cart.reduce((s,p)=>s+p.qty,0);
  const el = document.getElementById("cartCount");
  if(el) el.textContent = count;
}
function renderProducts(products, containerId){
  const c = document.getElementById(containerId);
  if(!c) return;
  c.innerHTML = "";
  products.forEach(p=>{
    const card = document.createElement("div");
    card.className = "card product";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="muted">${p.short}</div>
      <div class="price">$${p.price.toFixed(2)} MXN</div>
      <div style="margin-top:10px">
        <button class="btn" onclick='addToCart(${JSON.stringify(p).replaceAll("'", "\'")})'>Agregar</button>
        <a class="muted" href="javascript:void(0)" onclick='showDetails(${JSON.stringify(p).replaceAll("'", "\'")})'> Ver</a>
      </div>
    `;
    c.appendChild(card);
  });
}
function showDetails(p){
  const html = `<div style="padding:12px"><h3>${p.name}</h3><img src="${p.image}" style="width:100%;max-width:320px;border-radius:10px"/><p>${p.long}</p><p class="price">$${p.price.toFixed(2)} MXN</p><p class="terms">Transacción segura por pasarelas externas.</p></div>`;
  const w = window.open("", "_blank", "width=420,height=520");
  w.document.write(html);
}
function simulateCheckout(){
  const cart = getCart();
  if(cart.length === 0){ alert("El carrito está vacío"); return; }
  // Build a simple transaction description
  let total = 0;
  let desc = "Detalle de la transacción:\n";
  cart.forEach(p=>{ desc += `${p.qty} x ${p.name} - $${(p.price*p.qty).toFixed(2)} MXN\n`; total += p.price*p.qty; });
  desc += `Total: $${total.toFixed(2)} MXN\n\nMétodo: Pago con tarjeta (simulado).\nContrato electrónico: Aceptado al confirmar.`;
  if(confirm(desc + "\n\n¿Confirmas la compra?")){
    // Clear cart
    localStorage.removeItem(CART_KEY);
    updateCartCount();
    alert("¡Compra simulada realizada! Revisa tu correo (simulado).");
  }
}
function init(){
  updateCartCount();
  // sample product list (same used in catalog)
  const products = [
    {id:1,name:"Limpiador Suave - Jeri's Choice", price:150.00, image:"images/product_cleanser.svg", short:"Limpia y calma la piel", long:"Limpiador natural, con aloe y extractos calmantes. Uso: aplicar sobre piel húmeda y enjuagar.", category:"Limpiadores"},
    {id:2,name:"Suero Vitamina C - Jeri's Choice", price:320.00, image:"images/product_serum.svg", short:"Ilumina y unifica", long:"Suero con vitamina C estable y ácido hialurónico. Uso: aplicar 2-3 gotas en rostro limpio.", category:"Sueros"},
    {id:3,name:"Mascarilla Nutritiva - Jeri's Choice", price:220.00, image:"images/product_mask.svg", short:"Ritual semanal de nutrición", long:"Mascarilla en crema con arcilla suave y aceites nutritivos. Uso: aplicar 10 min y retirar.", category:"Mascarillas"},
    {id:4,name:"Crema Hidratante de Día - Jeri's Choice", price:260.00, image:"images/product_moisturizer.svg", short:"Hidratación ligera", long:"Hidratante con filtros antioxidantes y textura ligera. Uso: mañana y noche.", category:"Hidratantes"}
  ];
  // Render on catalog page if present
  renderProducts(products, "productGrid");
  // Also render featured on home
  renderProducts(products.slice(0,3), "featuredGrid");
  // Attach checkout button
  const checkoutBtn = document.getElementById("checkoutBtn");
  if(checkoutBtn) checkoutBtn.addEventListener("click", simulateCheckout);
}
window.addEventListener("DOMContentLoaded", init);

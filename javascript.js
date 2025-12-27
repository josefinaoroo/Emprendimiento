// ============== CONFIG ==============
// Cambiá este número por tu WhatsApp (formato internacional sin +)
// Ejemplo Argentina: 54911XXXXXXXX
const WHATSAPP_NUMBER = "5491167853979";

// Mensaje base (podés editarlo)
const BASE_MSG = "Hola! Quiero pedir un producto personalizado.";

// ============== HELPERS ==============
function buildWhatsAppLink({ name, product, details }) {
  const msg =
    `${BASE_MSG}\n\n` +
    `Nombre: ${name}\n` +
    `Producto: ${product}\n` +
    `Detalles: ${details}\n\n` +
    `¿Me pasás presupuesto y tiempos?`;

  const encoded = encodeURIComponent(msg);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

// ============== NAV (MOBILE) ==============
const navToggle = document.getElementById("navToggle");
const navList = document.getElementById("navList");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Cierra menú cuando tocan un link
  navList.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navList.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ============== YEAR FOOTER ==============
document.getElementById("year").textContent = new Date().getFullYear();

// ============== PRODUCT SELECT (BUTTONS) ==============
const productSelect = document.getElementById("product");
document.querySelectorAll(".js-select").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".p-card");
    const p = card?.dataset?.product;
    if (p && productSelect) {
      productSelect.value = p;
      document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ============== FORM => WHATSAPP ==============
const form = document.getElementById("form");
const whatsBtn = document.getElementById("whatsBtn");
const floatWpp = document.getElementById("floatWpp");

// Link default para los botones de WhatsApp
const defaultLink = buildWhatsAppLink({
  name: "—",
  product: "Consulta general",
  details: "Quiero info de productos y precios."
});

if (whatsBtn) whatsBtn.href = defaultLink;
if (floatWpp) floatWpp.href = defaultLink;

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const product = document.getElementById("product").value.trim();
    const details = document.getElementById("details").value.trim();

    const link = buildWhatsAppLink({ name, product, details });

    window.open(link, "_blank", "noopener,noreferrer");
    form.reset();
  });
}

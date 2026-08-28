const state = {
    view: "dashboard",
    products: [],
    categories: [],
    users: [],
    sales: [],
    cart: [],
};
const $ = (selector) => document.querySelector(selector);
const money = (value) =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    }).format(Number(value) || 0);
const date = (value) =>
    value
        ? new Intl.DateTimeFormat("es-CL", { dateStyle: "medium" }).format(
              new Date(value),
          )
        : "-";
const escapeHtml = (value = "") =>
    String(value).replace(
        /[&<>'"]/g,
        (char) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                "'": "&#39;",
                '"': "&quot;",
            })[char],
    );
const idOf = (item) => item.id ?? item.dataValues?.id;

async function api(url, options = {}) {
    const response = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
        ...options,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok)
        throw new Error(
            data.message || data.error || "No se pudo completar la operación.",
        );
    return data;
}

function notify(message, type = "error") {
    const region = $("#alert-region");
    region.innerHTML = `<div class="alert ${type}">${escapeHtml(message)}</div>`;
    setTimeout(() => {
        region.innerHTML = "";
    }, 4500);
}

async function loadData() {
    const [products, categories, users, sales] = await Promise.all([
        api("/api/products"),
        api("/api/categories"),
        api("/api/users"),
        api("/api/sales"),
    ]);
    state.products = products.products || [];
    state.categories = categories.categories || [];
    state.users = users.users || [];
    state.sales = sales.sales || [];
}

function activateNav(view) {
    state.view = view;
    document
        .querySelectorAll("[data-view]")
        .forEach((button) =>
            button.classList.toggle("is-active", button.dataset.view === view),
        );
    const titles = {
        dashboard: "Resumen operativo",
        products: "Productos",
        categories: "Categorías",
        users: "Usuarios",
        sales: "Ventas",
    };
    $("#page-title").textContent = titles[view];
    const template = $(`#${view}-template`);
    $("#app-content").innerHTML = template ? template.innerHTML : "";
    renderView();
}

function renderView() {
    if (state.view === "dashboard") renderDashboard();
    if (state.view === "products") renderProducts();
    if (state.view === "categories") renderCategories();
    if (state.view === "users") renderUsers();
    if (state.view === "sales") renderSales();
}

function renderDashboard() {
    $("#metric-products").textContent = state.products.length;
    $("#metric-sales").textContent = state.sales.length;
    $("#metric-users").textContent = state.users.length;
    $("#metric-total").textContent = money(
        state.sales.reduce((total, sale) => total + Number(sale.total || 0), 0),
    );
    const sales = [...state.sales]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    $("#recent-sales").innerHTML = sales.length
        ? sales
              .map(
                  (sale) =>
                      `<div class="sale-row"><div><strong>Venta #${idOf(sale)}</strong><small>${escapeHtml(sale.customer ? `${sale.customer.firstName} ${sale.customer.lastName}` : "Cliente sin asignar")}</small></div><span class="sale-amount">${money(sale.total)}</span></div>`,
              )
              .join("")
        : '<div class="empty-state">Todavía no hay ventas.</div>';
    const low = [...state.products]
        .filter((product) => Number(product.stock) <= 5)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 5);
    $("#low-stock").innerHTML = low.length
        ? low
              .map(
                  (product) =>
                      `<div class="stock-row"><div><strong>${escapeHtml(product.name)}</strong><small>${money(product.price)}</small></div><span class="stock-tag">${product.stock} disponibles</span></div>`,
              )
              .join("")
        : '<div class="empty-state">Inventario saludable.</div>';
}

function renderProducts() {
    const query = ($("#product-search")?.value || "").toLowerCase();
    const products = state.products.filter((product) =>
        `${product.name} ${product.description || ""}`
            .toLowerCase()
            .includes(query),
    );
    $("#product-count").textContent = `${products.length} registros`;
    $("#products-body").innerHTML = products.length
        ? products
              .map(
                  (product) =>
                      `<tr><td><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.description || "Sin descripción")}</small></td><td>${escapeHtml(product.category?.name || categoryName(product.categoryId))}</td><td>${money(product.price)}</td><td><span class="stock-tag">${product.stock}</span></td><td><div class="row-actions"><button class="icon-button" data-action="edit-product" data-id="${idOf(product)}" title="Editar">✎</button><button class="icon-button" data-action="delete-product" data-id="${idOf(product)}" title="Eliminar">×</button></div></td></tr>`,
              )
              .join("")
        : '<tr><td colspan="5" class="empty-state">No se encontraron productos.</td></tr>';
}
function categoryName(categoryId) {
    return (
        state.categories.find((category) => idOf(category) == categoryId)
            ?.name || "Sin categoría"
    );
}
function renderCategories() {
    $("#categories-grid").innerHTML = state.categories.length
        ? state.categories
              .map((category) => {
                  const total = state.products.filter(
                      (product) => product.categoryId == idOf(category),
                  ).length;
                  return `<button class="category-card" type="button" data-action="category-detail" data-id="${idOf(category)}"><strong>${escapeHtml(category.name)}</strong><small>${total} producto${total === 1 ? "" : "s"}</small><span class="category-link">Ver productos ↗</span></button>`;
              })
              .join("")
        : '<div class="empty-state">No hay categorías creadas.</div>';
}
function categoryDetail(categoryId) {
    const category = state.categories.find((item) => idOf(item) == categoryId);
    if (!category) return;
    const products = state.products.filter(
        (product) => product.categoryId == categoryId,
    );
    const content = products.length
        ? `<div class="category-products">${products.map((product) => `<div class="category-product"><div><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.description || "Sin descripción")}</small></div><div class="category-product-meta"><strong>${money(product.price)}</strong><span class="stock-tag">${product.stock} en stock</span></div></div>`).join("")}</div>`
        : '<div class="empty-state">Esta categoría todavía no tiene productos asociados.</div>';
    openModal(`Productos de ${category.name}`, content, "Cerrar");
    $("#entity-form").innerHTML =
        `${content}<div class="form-actions"><button class="button button-primary" type="button" data-action="close-modal">Cerrar</button></div>`;
}
function renderUsers() {
    $("#users-body").innerHTML = state.users.length
        ? state.users
              .map(
                  (user) =>
                      `<tr><td><strong>${escapeHtml(user.firstName)} ${escapeHtml(user.lastName)}</strong></td><td>${escapeHtml(user.profile?.username || "-")}</td><td>${escapeHtml(user.email)}</td><td>${escapeHtml(user.rut)}</td><td><div class="row-actions"><button class="icon-button" data-action="edit-user" data-id="${idOf(user)}" title="Editar">✎</button><button class="icon-button" data-action="delete-user" data-id="${idOf(user)}" title="Eliminar">×</button></div></td></tr>`,
              )
              .join("")
        : '<tr><td colspan="5" class="empty-state">No hay usuarios creados.</td></tr>';
}
function renderSales() {
    $("#sales-body").innerHTML = state.sales.length
        ? state.sales
              .map(
                  (sale) =>
                      `<tr><td><strong>#${idOf(sale)}</strong></td><td>${escapeHtml(sale.customer ? `${sale.customer.firstName} ${sale.customer.lastName}` : "Sin cliente")}</td><td>${date(sale.date)}</td><td><strong>${money(sale.total)}</strong></td><td><button class="text-button" data-action="sale-detail" data-id="${idOf(sale)}">Detalle ↗</button></td></tr>`,
              )
              .join("")
        : '<tr><td colspan="5" class="empty-state">No hay ventas registradas.</td></tr>';
}

function field(
    label,
    name,
    value = "",
    type = "text",
    required = true,
    full = false,
) {
    return `<label class="form-field ${full ? "full" : ""}">${label}<input name="${name}" type="${type}" value="${escapeHtml(value)}" ${required ? "required" : ""}></label>`;
}
function openModal(title, content, submitLabel = "Guardar") {
    $("#modal-title").textContent = title;
    $("#entity-form").innerHTML =
        `${content}<div class="form-actions"><button class="button button-quiet" type="button" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">${submitLabel}</button></div>`;
    $("#modal").hidden = false;
}
function closeModal() {
    $("#modal").hidden = true;
}
function productForm(product = {}) {
    openModal(
        product.id ? "Editar producto" : "Nuevo producto",
        `<div class="form-grid">${field("Nombre", "name", product.name)}${field("Precio", "price", product.price, "number")} ${field("Stock", "stock", product.stock ?? 0, "number")}<label class="form-field">Categoría<select name="categoryId" required>${state.categories.map((category) => `<option value="${idOf(category)}" ${product.categoryId == idOf(category) ? "selected" : ""}>${escapeHtml(category.name)}</option>`).join("")}</select></label>${field("Descripción", "description", product.description || "", "text", false, true)}</div>`,
    );
    $("#entity-form").dataset.type = "product";
    $("#entity-form").dataset.id = product.id || "";
}
function categoryForm() {
    openModal(
        "Nueva categoría",
        `<div class="form-grid">${field("Nombre", "name", "", "text", true, true)}</div>`,
    );
    $("#entity-form").dataset.type = "category";
}
function userForm(user = {}) {
    openModal(
        user.id ? "Editar usuario" : "Nuevo usuario",
        `<div class="form-grid">${field("Nombre", "firstName", user.firstName)}${field("Apellido", "lastName", user.lastName)}${field("RUT", "rut", user.rut)}${field("Correo", "email", user.email, "email")}${field("Usuario", "username", user.profile?.username || "")}${field("Contraseña", "password", "", "password", !user.id, true)}</div>`,
    );
    $("#entity-form").dataset.type = "user";
    $("#entity-form").dataset.id = user.id || "";
}
function saleForm() {
    state.cart = [];
    openModal(
        "Registrar venta",
        `<div class="form-grid"><label class="form-field full">Cliente<select name="userId" required><option value="">Seleccionar cliente</option>${state.users.map((user) => `<option value="${idOf(user)}">${escapeHtml(user.firstName)} ${escapeHtml(user.lastName)}</option>`).join("")}</select></label><label class="form-field full">Producto<select id="cart-product"><option value="">Agregar producto...</option>${state.products
            .filter((product) => product.stock > 0)
            .map(
                (product) =>
                    `<option value="${idOf(product)}">${escapeHtml(product.name)} · ${money(product.price)}</option>`,
            )
            .join(
                "",
            )}</select></label><div class="full" id="cart-lines"><div class="empty-state">Agrega productos al carrito.</div></div><div class="cart-total full"><span>Total</span><span id="cart-total">$0</span></div></div>`,
    );
    $("#entity-form").dataset.type = "sale";
}
function renderCart() {
    const lines = $("#cart-lines");
    if (!lines) return;
    lines.innerHTML = state.cart.length
        ? state.cart
              .map(
                  (line) =>
                      `<div class="cart-line"><span>${escapeHtml(line.name)}</span><input type="number" min="1" max="${line.stock}" value="${line.quantity}" data-cart-id="${line.id}"><button class="icon-button" type="button" data-action="remove-cart" data-id="${line.id}">×</button></div>`,
              )
              .join("")
        : '<div class="empty-state">Agrega productos al carrito.</div>';
    $("#cart-total").textContent = money(
        state.cart.reduce((sum, line) => sum + line.price * line.quantity, 0),
    );
}

async function submitForm(form) {
    const type = form.dataset.type;
    const id = form.dataset.id;
    const formData = Object.fromEntries(new FormData(form));
    try {
        if (type === "product")
            await api(`/api/products${id ? `/${id}` : ""}`, {
                method: id ? "PUT" : "POST",
                body: JSON.stringify({
                    ...formData,
                    price: Number(formData.price),
                    stock: Number(formData.stock),
                    categoryId: Number(formData.categoryId),
                }),
            });
        if (type === "category")
            await api("/api/categories", {
                method: "POST",
                body: JSON.stringify(formData),
            });
        if (type === "user") {
            const payload = { ...formData };
            if (!payload.password) delete payload.password;
            await api(`/api/users${id ? `/${id}` : ""}`, {
                method: id ? "PUT" : "POST",
                body: JSON.stringify(payload),
            });
        }
        if (type === "sale") {
            if (!formData.userId || !state.cart.length)
                throw new Error(
                    "Selecciona un cliente y agrega al menos un producto.",
                );
            await api("/api/sales", {
                method: "POST",
                body: JSON.stringify({
                    userId: Number(formData.userId),
                    cart: state.cart.map((line) => ({
                        productId: line.id,
                        quantity: Number(line.quantity),
                    })),
                }),
            });
        }
        closeModal();
        await refresh();
        notify("Operación completada correctamente.", "success");
    } catch (error) {
        notify(error.message);
    }
}
async function refresh() {
    $("#app-content").innerHTML =
        '<div class="loading-state"><span class="loader"></span>Actualizando datos...</div>';
    try {
        await loadData();
        activateNav(state.view);
    } catch (error) {
        $("#app-content").innerHTML =
            `<div class="empty-state">${escapeHtml(error.message)}<br><button class="button button-primary" data-action="refresh">Reintentar</button></div>`;
    }
}

$("#refresh-button").addEventListener("click", refresh);
document.addEventListener("click", async (event) => {
    const target = event.target.closest("[data-view], [data-action]");
    if (!target) return;
    if (target.dataset.view) return activateNav(target.dataset.view);
    const action = target.dataset.action;
    if (action === "refresh") return refresh();
    if (action === "close-modal") return closeModal();
    if (action === "new-product") return productForm();
    if (action === "new-category") return categoryForm();
    if (action === "new-user") return userForm();
    if (action === "new-sale") return saleForm();
    if (action === "category-detail") return categoryDetail(target.dataset.id);
    if (action === "edit-product")
        return productForm(
            state.products.find((item) => idOf(item) == target.dataset.id),
        );
    if (action === "edit-user")
        return userForm(
            state.users.find((item) => idOf(item) == target.dataset.id),
        );
    if (action === "remove-cart") {
        state.cart = state.cart.filter((line) => line.id != target.dataset.id);
        return renderCart();
    }
    if (action === "delete-product" || action === "delete-user") {
        if (!confirm("¿Eliminar este registro?")) return;
        const resource = action === "delete-product" ? "products" : "users";
        try {
            await api(`/api/${resource}/${target.dataset.id}`, {
                method: "DELETE",
            });
            await refresh();
            notify("Registro eliminado.", "success");
        } catch (error) {
            notify(error.message);
        }
    }
    if (action === "sale-detail") {
        try {
            const data = await api(`/api/sales/${target.dataset.id}`);
            const sale = data.sale;
            const detailHtml = `<div>${(sale.products || []).map((line) => `<div class="sale-row"><span>${escapeHtml(line.productName)} × ${line.quantity}</span><strong>${money(line.subtotal)}</strong></div>`).join("")}${(sale.products || []).length === 0 ? '<div class="empty-state">Esta venta no tiene productos asociados.</div>' : ""}<div class="cart-total"><span>Total</span><span>${money(sale.total)}</span></div></div>`;
            openModal(`Detalle de venta #${idOf(sale)}`, detailHtml, "Cerrar");
            $("#entity-form").innerHTML =
                `${detailHtml}<div class="form-actions"><button class="button button-primary" type="button" data-action="close-modal">Cerrar</button></div>`;
        } catch (error) {
            notify(error.message);
        }
    }
});
document.addEventListener("input", (event) => {
    if (event.target.id === "product-search") renderProducts();
    if (event.target.dataset.cartId) {
        const line = state.cart.find(
            (item) => item.id == event.target.dataset.cartId,
        );
        if (line) {
            line.quantity = Math.max(
                1,
                Math.min(line.stock, Number(event.target.value) || 1),
            );
            renderCart();
        }
    }
});
document.addEventListener("change", (event) => {
    if (event.target.id === "cart-product" && event.target.value) {
        const product = state.products.find(
            (item) => idOf(item) == event.target.value,
        );
        const line = state.cart.find((item) => item.id == product.id);
        if (line) line.quantity = Math.min(line.stock, line.quantity + 1);
        else
            state.cart.push({
                id: idOf(product),
                name: product.name,
                price: Number(product.price),
                stock: Number(product.stock),
                quantity: 1,
            });
        event.target.value = "";
        renderCart();
    }
});
document.addEventListener("submit", (event) => {
    if (event.target.id === "entity-form") {
        event.preventDefault();
        submitForm(event.target);
    }
});

(async function init() {
    try {
        await loadData();
        activateNav("dashboard");
    } catch (error) {
        $("#app-content").innerHTML =
            `<div class="empty-state">No fue posible cargar la información.<br><small>${escapeHtml(error.message)}</small><br><button class="button button-primary" data-action="refresh">Reintentar</button></div>`;
    }
})();

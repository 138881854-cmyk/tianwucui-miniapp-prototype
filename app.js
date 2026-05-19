const screens = [...document.querySelectorAll("[data-screen]")];
const tabButtons = [...document.querySelectorAll("[data-tab]")];
const roleButtons = [...document.querySelectorAll("[data-role]")];
const goButtons = [...document.querySelectorAll("[data-go]")];
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const sceneButtons = [...document.querySelectorAll("[data-scene]")];
const productOpenButtons = [...document.querySelectorAll("[data-open-product]")];
const buyButtons = [...document.querySelectorAll("[data-buy]")];

const products = {
  porridge: {
    name: "天物萃代餐粥",
    mark: "萃",
    className: "porridge",
    tags: ["早餐替代", "体重管理"],
    desc: "五谷 + 蛋白质，适合早餐不稳定、想减少油腻外卖的人。",
    spec: "1桶 / 7餐",
    usage: "早餐替代",
    category: "早餐替代",
    prices: { vip: 199, agent: 99, normal: 298 },
    labels: { vip: "399会员价", agent: "自用代理价", normal: "普通零售价" },
    reasons: ["使用场景清楚，不靠概念卖货。", "适合作为会员长期复购品。", "可以和打卡、课程形成闭环。"],
    fits: ["早餐经常不稳定", "想减少外卖早餐", "需要体重管理陪伴"],
  },
  powder: {
    name: "天物萃代餐粉",
    mark: "粉",
    className: "powder",
    tags: ["控卡", "便携"],
    desc: "适合通勤和办公室场景，便携冲泡，降低外食频次。",
    spec: "7包 / 1盒",
    usage: "工作日替餐",
    category: "体重管理",
    prices: { vip: 199, agent: 99, normal: 298 },
    labels: { vip: "399会员价", agent: "自用代理价", normal: "普通零售价" },
    reasons: ["便携性强，适合工作日使用。", "减少临时外食和高油早餐。", "适合与课程和打卡组合成周期方案。"],
    fits: ["经常通勤", "办公室早餐", "想控制外食"],
  },
  nutrient: {
    name: "复合维矿营养素",
    mark: "营",
    className: "nutrient",
    tags: ["营养补充", "随餐"],
    desc: "适合饮食结构不稳定的人做基础补充，不替代正餐。",
    spec: "30日装",
    usage: "随餐补充",
    category: "营养补充",
    prices: { vip: 168, agent: 158, normal: 168 },
    labels: { vip: "精选价", agent: "自用价", normal: "精选价" },
    reasons: ["基础补充，不制造健康焦虑。", "适合与代餐和正餐一起管理。", "降低外部平台盲买成本。"],
    fits: ["饮食不规律", "常外食", "基础补充"],
  },
  cake: {
    name: "低甜素食糕点",
    mark: "素",
    className: "cake",
    tags: ["素食轻点", "低甜"],
    desc: "给下午茶一个低负担选择，减少失控加餐。",
    spec: "6枚装",
    usage: "下午茶替代",
    category: "轻负担零食",
    prices: { vip: 59, agent: 55, normal: 59 },
    labels: { vip: "尝鲜价", agent: "自用价", normal: "尝鲜价" },
    reasons: ["满足口腹感，不把健康做成苦修。", "适合社群活动和会员尝鲜。", "能扩展健康生活场景。"],
    fits: ["想控制甜食", "下午茶替代", "素食偏好"],
  },
};

const roleState = {
  vip: {
    homeTaskTitle: "早餐补货 + 晚上直播",
    homeTaskDesc: "你常购的代餐粥预计 5 天后吃完，今晚有杨医生直播。",
    shopRoleTitle: "399会员价已生效",
    shopRoleDesc: "商品会优先显示你当前能买到的价格。",
    checkoutDiscount: "已按会员价",
  },
  agent: {
    homeTaskTitle: "按自用价补货，不进复杂代理后台",
    homeTaskDesc: "你当前重点是便宜复购，经营工具会放在个人中心。",
    shopRoleTitle: "自用代理价已生效",
    shopRoleDesc: "首页和商城只强调补货价，不制造分销感。",
    checkoutDiscount: "已按自用价",
  },
  normal: {
    homeTaskTitle: "先看推荐理由，再决定是否开通会员",
    homeTaskDesc: "普通价可直接购买，长期复购建议开通399会员。",
    shopRoleTitle: "当前为普通零售价",
    shopRoleDesc: "长期购买可开通会员，代餐类商品更划算。",
    checkoutDiscount: "暂无身份优惠",
  },
};

let currentRole = "vip";
let currentProduct = "porridge";
const cart = { porridge: 1 };

function money(value) {
  return `¥${value}`;
}

function getProduct(key = currentProduct) {
  return products[key] || products.porridge;
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

function productPrice(key) {
  return getProduct(key).prices[currentRole];
}

function productLabel(key) {
  return getProduct(key).labels[currentRole];
}

function cartCount() {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function cartTotal() {
  return Object.entries(cart).reduce((sum, [key, qty]) => sum + productPrice(key) * qty, 0);
}

function showScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === name);
  });
  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === name);
  });
}

function renderRole() {
  const role = roleState[currentRole];
  Object.entries(role).forEach(([id, value]) => setText(id, value));

  ["home", "shop", "detail"].forEach((area) => {
    const priceId = area === "home" ? "homePorridgePrice" : area === "shop" ? "shopPorridgePrice" : "detailPrice";
    const labelId = area === "home" ? "homePorridgeLabel" : area === "shop" ? "shopPorridgeLabel" : "detailPriceLabel";
    setText(priceId, money(productPrice("porridge")));
    setText(labelId, productLabel("porridge"));
  });

  setText("shopPowderPrice", money(productPrice("powder")));
  setText("shopPowderLabel", productLabel("powder"));
  setText("homeV06Price", money(productPrice("porridge")));
  setText("homeV06Label", productLabel("porridge"));
  renderProduct(currentProduct);
  renderCart();
}

function renderProduct(key) {
  const product = getProduct(key);
  currentProduct = key;
  setText("detailMark", product.mark);
  setText("detailName", product.name);
  setText("detailDesc", product.desc);
  setText("detailSpec", product.spec);
  setText("detailUsage", product.usage);
  setText("detailPrice", money(productPrice(key)));
  setText("detailPriceLabel", productLabel(key));

  const pack = document.getElementById("detailPack");
  if (pack) pack.className = `pack ${product.className} hero-pack`;

  const tags = document.getElementById("detailTags");
  if (tags) tags.innerHTML = product.tags.map((tag) => `<span>${tag}</span>`).join("");

  const reasons = document.getElementById("detailReasons");
  if (reasons) {
    reasons.innerHTML = product.reasons
      .map((item, index) => `<div><span>${index + 1}</span>${item}</div>`)
      .join("");
  }

  const fits = document.getElementById("detailFits");
  if (fits) fits.innerHTML = product.fits.map((item) => `<span>${item}</span>`).join("");
}

function renderCartLine(key, qty) {
  const product = getProduct(key);
  return `
    <article class="cart-line">
      <div class="product-image">
        <div class="pack ${product.className}"><span>${product.mark}</span></div>
      </div>
      <div class="cart-line-main">
        <h2>${product.name}</h2>
        <p>${product.category} · ${productLabel(key)}</p>
        <div class="cart-line-bottom">
          <strong class="cart-line-price">${money(productPrice(key))}</strong>
          <div class="stepper">
            <button type="button" data-change="${key}" data-delta="-1">−</button>
            <strong>${qty}</strong>
            <button type="button" data-change="${key}" data-delta="1">＋</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderCart() {
  const list = document.getElementById("cartList");
  const checkoutList = document.getElementById("checkoutList");
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
  const html = entries.length
    ? entries.map(([key, qty]) => renderCartLine(key, qty)).join("")
    : `<section class="cart-service"><h2>购物袋是空的</h2><p>先去商城挑选适合你的产品。</p></section>`;

  if (list) list.innerHTML = html;
  if (checkoutList) checkoutList.innerHTML = html;

  const total = money(cartTotal());
  setText("cartTotal", total);
  setText("checkoutSubtotal", total);
  setText("checkoutTotal", total);
  setText("checkoutDiscount", roleState[currentRole].checkoutDiscount);

  ["cartBadge", "cartBadgeShop", "cartBadgeDetail"].forEach((id) => setText(id, String(cartCount())));

  document.querySelectorAll("[data-change]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.change;
      const delta = Number(button.dataset.delta);
      cart[key] = Math.max(0, (cart[key] || 0) + delta);
      if (cart[key] === 0) delete cart[key];
      renderCart();
    });
  });
}

function addToCart(key) {
  cart[key] = (cart[key] || 0) + 1;
  renderCart();
}

function applyFilter(filter) {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
  document.querySelectorAll("[data-category]").forEach((card) => {
    const categories = card.dataset.category.split(" ");
    card.style.display = filter === "all" || categories.includes(filter) ? "" : "none";
  });
}

roleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentRole = button.dataset.role;
    roleButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderRole();
  });
});

goButtons.forEach((button) => button.addEventListener("click", () => showScreen(button.dataset.go)));
tabButtons.forEach((button) => button.addEventListener("click", () => showScreen(button.dataset.tab)));
filterButtons.forEach((button) => button.addEventListener("click", () => applyFilter(button.dataset.filter)));
sceneButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.go);
    applyFilter(button.dataset.scene);
  });
});
productOpenButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderProduct(button.dataset.openProduct);
    showScreen("product");
  });
});
buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    addToCart(button.dataset.buy);
    showScreen("cart");
  });
});

document.querySelector("[data-add-current]")?.addEventListener("click", () => {
  addToCart(currentProduct);
  showScreen("cart");
});

document.querySelector("[data-buy-current]")?.addEventListener("click", () => {
  addToCart(currentProduct);
  showScreen("checkout");
});

renderRole();
renderCart();

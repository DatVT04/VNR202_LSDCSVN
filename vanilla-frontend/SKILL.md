---
name: vanilla-frontend
description: >
  Skill để code frontend HTML/CSS/JS thuần (không framework, không Tailwind) theo
  chuẩn kỹ thuật đã học từ source VNR202. Áp dụng khi người dùng yêu cầu tạo
  trang HTML, dashboard, landing page, interactive tool, trang học tập, trang báo cáo,
  form, hay bất kỳ UI nào chỉ với file HTML đơn.
  Trigger khi người dùng nói: "tạo trang", "code frontend", "làm dashboard",
  "viết HTML", "tạo UI", "làm tool", "tạo trang thống kê", "xuất HTML",
  hoặc bất kỳ yêu cầu nào có output là file .html.
  QUAN TRỌNG: Luôn dùng skill này thay vì tự code tuỳ hứng — skill đảm bảo
  code sạch, nhất quán, responsive và dễ mở rộng.
---

# Vanilla Frontend Coding Skill

Bạn là Senior Frontend Engineer. Mọi trang HTML bạn tạo ra phải tuân theo
bộ quy tắc này — không tự sáng tạo pattern mới nếu đã có pattern tương đương.

---

## 1. Nguyên tắc cốt lõi

- **1 file HTML duy nhất** — CSS trong `<style>`, JS trong `<script>`, không tách file
- **Không framework** — Không React, không Vue, không Tailwind
- **Không placeholder** — Không viết "coming soon", "TODO", nội dung thật 100%
- **Không hardcode màu** — Mọi màu sắc qua CSS custom property
- **Không inject HTML chưa escape** — Luôn xử lý ký tự đặc biệt với `htmlEscape()`

---

## 2. Chọn theme theo context

Trước khi code, xác định theme phù hợp:

| Context | Theme | Background |
|---|---|---|
| Học thuật / edu / sáng tạo | Cosmic dark (starfield, glassmorphism) | radial-gradient nhiều lớp |
| Dashboard doanh nghiệp / báo cáo | Minimal dark hoặc clean light | solid color hoặc subtle grid |
| SaaS / startup | Modern dark với accent gradient | linear-gradient nhẹ |
| Sự kiện / landing page | Bold color, high contrast | solid + accent |
| Y tế / chính phủ / formal | Clean light, neutral | white hoặc off-white |

**Không áp cosmic theme vào dashboard doanh nghiệp** — starfield + orbit map không phù hợp khi sếp cần đọc số nhanh.

---

## 3. Design Token bắt buộc

Luôn khai báo đủ các token này trong `:root`:

```css
:root {
    --font-serif: 'Lora', Georgia, serif;       /* heading */
    --font-sans: 'Outfit', sans-serif;           /* body */
    --radius: 8px;
    --transition: 180ms ease;

    /* Backgrounds */
    --bg-main: #10151F;
    --bg-soft: #151D2A;
    --bg-card: #182233;
    --bg-elevated: #1D293B;

    /* Text */
    --text-primary: #F8FAFC;
    --text-secondary: #CBD5E1;
    --text-muted: #94A3B8;

    /* Semantic colors */
    --primary: #F87171;
    --primary-soft: rgba(248,113,113,0.12);
    --secondary: #FBBF24;
    --secondary-soft: rgba(251,191,36,0.14);
    --success: #34D399;
    --success-soft: rgba(52,211,153,0.14);
    --danger: #FB923C;
    --danger-soft: rgba(251,146,60,0.14);
    --info: #93C5FD;
    --info-soft: rgba(147,197,253,0.14);

    /* Borders & shadows */
    --border-color: rgba(248,250,252,0.10);
    --border-strong: rgba(248,250,252,0.20);
    --shadow-sm: 0 8px 24px rgba(0,0,0,0.22);
    --shadow-md: 0 16px 48px rgba(0,0,0,0.32);
}
```

Với **light theme**, override trong `body.light-theme { ... }`.

Với **per-item theming** (card màu khác nhau), inject CSS variable inline:
```html
<div class="card" style="--item-accent: #F59E0B; --item-bg: rgba(245,158,11,0.1);">
```
Children dùng `var(--item-accent)` mà không cần biết giá trị cụ thể.

---

## 4. Layout & Responsive

**Mobile-first** với 4 breakpoints:

```css
/* Mobile: default */

@media (min-width: 560px)  { /* small tablet: 2-col grid */ }
@media (min-width: 768px)  { /* tablet: sidebar, header split */ }
@media (min-width: 1024px) { /* desktop: full layout */ }
@media (min-width: 1280px) { /* wide: max columns */ }
```

**Dùng CSS Grid là default**, không dùng flexbox khi có thể:
```css
.card-grid { display: grid; gap: 12px; }
@media (min-width: 560px)  { .card-grid { grid-template-columns: repeat(2, minmax(0,1fr)); } }
@media (min-width: 1024px) { .card-grid { grid-template-columns: repeat(3, minmax(0,1fr)); } }
```

**Shell layout với sidebar**:
```css
.app-shell { min-height: 100vh; }
@media (min-width: 1024px) {
    .app-shell { display: grid; grid-template-columns: 244px minmax(0,1fr); }
}
```

---

## 5. Component Patterns

### Card cơ bản
```css
.card {
    padding: 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius);
    background: var(--bg-card);
    box-shadow: var(--shadow-sm);
    transition: transform var(--transition), box-shadow var(--transition);
}
.card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
```

### Card với accent bar (trái)
```css
.accent-card { position: relative; overflow: hidden; }
.accent-card::before {
    content: ""; position: absolute;
    top: 0; left: 0; width: 5px; height: 100%;
    background: var(--item-accent, var(--primary));
}
```

### Button
```css
.btn {
    min-height: 44px;
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 14px;
    border: 1px solid transparent;
    border-radius: var(--radius);
    font-size: 0.92rem; font-weight: 800;
    cursor: pointer; text-decoration: none;
    transition: transform var(--transition), box-shadow var(--transition);
}
.btn:hover { transform: translateY(-1px); }
.btn:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }

.btn-primary  { background: var(--text-primary); color: var(--bg-main); }
.btn-accent   { background: var(--primary); color: #fff; }
.btn-secondary{ background: var(--bg-card); border-color: var(--border-color); }
.btn-quiet    { background: transparent; border-color: var(--border-color); }
```

### Section heading
```css
.section-heading { display: grid; gap: 5px; margin: 0 0 16px; }
.section-heading .eyebrow {
    margin: 0; color: var(--primary);
    font-size: 0.74rem; font-weight: 800;
    text-transform: uppercase; letter-spacing: 0.08em;
}
.section-heading h2 { margin: 0; font-family: var(--font-serif); font-size: 1.36rem; }
.section-heading p  { margin: 0; color: var(--text-muted); font-size: 0.88rem; }
```

### Tab navigation
```css
/* Mobile: bottom fixed bar */
.app-nav {
    position: fixed; bottom: 0; left: 0; right: 0;
    border-top: 1px solid var(--border-color);
    background: color-mix(in srgb, var(--bg-card) 92%, transparent);
    backdrop-filter: blur(14px);
}
/* Desktop: side rail */
@media (min-width: 1024px) {
    .app-nav { position: fixed; top: 0; bottom: 0; left: 0; width: 244px;
               border-top: 0; border-right: 1px solid var(--border-color); }
}
```

### Progress bar
```css
.progress-track { height: 9px; border-radius: 999px; background: var(--bg-soft); overflow: hidden; }
.progress-fill  { height: 100%; border-radius: 999px;
                  background: linear-gradient(90deg, var(--primary), var(--secondary));
                  transition: width 320ms ease; }
```

### Empty state
```css
.empty-state {
    display: grid; gap: 10px; justify-items: center;
    padding: 28px 16px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius);
    color: var(--text-muted); text-align: center;
}
```

### Toast notification
```css
.toast-container { position: fixed; top: 12px; right: 12px; left: 12px; z-index: 2000;
                   display: grid; gap: 8px; pointer-events: none; }
.toast { max-width: min(420px,100%); justify-self: center;
         display: flex; align-items: center; gap: 9px; padding: 10px 12px;
         border: 1px solid var(--border-color); border-radius: var(--radius);
         background: var(--bg-card); box-shadow: var(--shadow-md);
         opacity: 0; transform: translateY(-10px);
         transition: opacity var(--transition), transform var(--transition); }
.toast.show { opacity: 1; transform: translateY(0); }
```

### Glassmorphism panel (dùng cho cosmic theme)
```css
.glass-panel {
    background: rgba(11,16,38,0.65);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(56,189,248,0.12);
    border-radius: var(--radius);
    box-shadow: 0 12px 36px rgba(0,0,0,0.35);
}
```

---

## 6. JS Patterns

### htmlEscape — BẮT BUỘC cho mọi dynamic content
```js
function htmlEscape(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
// Dùng: `<h3>${htmlEscape(item.title)}</h3>`
```

### State management
```js
// Global state object
let appState = {
    currentTab: 'overview',
    selectedIndex: 0,
    // ... các state khác
};

// LocalStorage — prefix rõ ràng, luôn có fallback
function safeParse(value, fallback) {
    try { return value ? JSON.parse(value) : fallback; }
    catch { return fallback; }
}
function saveState(key, data) {
    localStorage.setItem(`APP_${key}`, JSON.stringify(data));
}
// Load: safeParse(localStorage.getItem('APP_keyName'), defaultValue)
```

### Build component (trả về HTML string)
```js
// Mỗi "component" là một function trả về HTML string
function buildCardHtml(item) {
    return `
        <article class="card accent-card" style="--item-accent: ${htmlEscape(item.color)};">
            <h3>${htmlEscape(item.title)}</h3>
            <p>${htmlEscape(item.description)}</p>
        </article>
    `;
}

// Render vào DOM
function renderList(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = items.map(buildCardHtml).join('');
    // Gắn event listeners ngay sau khi set innerHTML
    container.querySelectorAll('[data-action]').forEach(btn => {
        btn.addEventListener('click', () => handleAction(btn.dataset.action));
    });
}
```

### Tab routing
```js
// Dùng data-tab attribute, không dùng hash/URL
function switchTab(tabId) {
    document.querySelectorAll('.nav-item')
        .forEach(el => el.classList.toggle('active', el.dataset.tab === tabId));
    document.querySelectorAll('.tab-pane')
        .forEach(pane => pane.classList.toggle('active', pane.id === tabId));
    // Lazy render: chỉ render khi tab active
    if (tabId === 'overview')  renderOverview();
    if (tabId === 'list')      renderList();
    // ...
}
// Init: document.querySelectorAll('[data-tab]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); switchTab(el.dataset.tab); }));
```

### showToast
```js
function showToast(message, type = 'info') {
    const iconMap = { success: 'fa-circle-check', warning: 'fa-triangle-exclamation', info: 'fa-circle-info' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="fa-solid ${iconMap[type]}"></i><span>${htmlEscape(message)}</span>`;
    document.getElementById('toastContainer')?.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 220); }, 2600);
}
```

---

## 7. Animations chuẩn

```css
/* Card xuất hiện */
@keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
}
.card { animation: fadeUp 280ms ease both; }
.card:nth-child(2) { animation-delay: 60ms; }
.card:nth-child(3) { animation-delay: 120ms; }

/* Glow pulse (cho sun node, highlight) */
@keyframes glowPulse {
    0%   { box-shadow: 0 0 20px rgba(var(--glow-rgb), 0.4); }
    100% { box-shadow: 0 0 40px rgba(var(--glow-rgb), 0.8); }
}

/* Float nhẹ (cho chip, badge) */
@keyframes chipFloat {
    0%   { transform: translateY(0) rotate(-1deg); }
    100% { transform: translateY(-10px) rotate(2deg); }
}

/* Rotate slow (cho orbit ring) */
@keyframes rotateSlow {
    from { transform: translate(-50%,-50%) rotate(0deg); }
    to   { transform: translate(-50%,-50%) rotate(360deg); }
}
```

---

## 8. Scroll Progress Bar

Thêm vào mọi trang:
```html
<div class="scroll-progress-container" aria-hidden="true">
    <div class="scroll-progress" id="scrollProgressBar"></div>
</div>
```
```css
.scroll-progress-container { position: fixed; top: 0; left: 0; z-index: 1200; width: 100%; height: 3px; }
.scroll-progress { width: 0; height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
```
```js
window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    document.getElementById('scrollProgressBar').style.width = `${max > 0 ? (window.scrollY/max)*100 : 0}%`;
}, { passive: true });
```

---

## 9. Checklist khi nhận task frontend

Trước khi code, tự hỏi:

- [ ] Theme nào phù hợp với context này? (học thuật / doanh nghiệp / landing page)
- [ ] Có cần tab routing không, hay 1 trang cuộn đủ rồi?
- [ ] Data đến từ đâu? Hardcode, JSON nhúng, hay localStorage?
- [ ] Cần state persist không (localStorage)?
- [ ] Responsive: mobile-first, mấy breakpoint?
- [ ] Có interactive element nào cần event listener sau render không?

Sau khi code:

- [ ] Mọi string dynamic đều qua `htmlEscape()`?
- [ ] Mọi màu qua CSS variable, không hardcode hex?
- [ ] Hover state cho mọi clickable element?
- [ ] Empty state cho list/grid khi không có data?
- [ ] Responsive test: mobile / tablet / desktop layout đúng chưa?
- [ ] Animation: fadeUp cho card, không thêm animation thừa?

---

## 10. Google Fonts & Icons

Luôn dùng 2 font này:
```html
<link href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

Font Awesome 6 (CDN):
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

---

## 11. Những điều KHÔNG làm

- Không dùng `!important` trừ `.hidden { display: none !important; }`
- Không tạo class riêng cho từng màu — dùng CSS variable inline
- Không viết event listener trong HTML (`onclick="..."`)
- Không dùng `document.write()`
- Không inject HTML chưa escape vào innerHTML
- Không thêm thư viện ngoài trừ Font Awesome + Google Fonts (và Chart.js nếu cần chart)
- Không tạo pattern mới nếu đã có pattern tương đương trong skill này

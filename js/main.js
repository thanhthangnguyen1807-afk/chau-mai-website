/* ==========================================================================
   CHÂU MAI — main.js
   ▸ Chỉ cần sửa thông tin công ty trong SITE bên dưới: header, footer,
     trang Liên hệ, nút Zalo… sẽ tự cập nhật trên mọi trang.
   ▸ Để trống ('') mục nào chưa có: web sẽ hiện "Đang cập nhật" và ẩn link.
   ========================================================================== */
const SITE = {
    shortName: 'Châu Mai',
    fullName:  'Công ty TNHH Nông Lâm Nghiệp Châu Mai',
    tagline:   'Nông Lâm Nghiệp',
    founded:   '',                              // vd: '2015'
    address:   'Xuân Mai, Chương Mỹ, Hà Nội',  // địa chỉ đầy đủ
    phone:     '',                              // vd: '0912345678' (chỉ chữ số)
    phoneText: '',                              // vd: '0912 345 678' (cách hiển thị)
    email:     'thanhthangnguyen1807@gmail.com',// ← thay bằng email công ty
    hours:     'Thứ 2 – Thứ 6, 8:00 – 17:00',
    facebook:  '',                              // link trang Facebook
    youtube:   '',                              // link kênh YouTube
    zalo:      '',                              // vd: 'https://zalo.me/0912345678'
    formEndpoint: '',                           // vd: 'https://formspree.io/f/xxxxxxx'
    credit:    'Thiết kế và phát triển bởi Nguyễn Thanh Thắng'
};

const NAV = [
    { href: 'index.html',      label: 'Trang chủ',  key: 'home' },
    { href: 'gioi-thieu.html', label: 'Giới thiệu', key: 'about' },
    { href: 'thanh-tuu.html',  label: 'Thành tựu',  key: 'research' },
    { href: 'san-pham.html',   label: 'Sản phẩm',   key: 'products' },
    { href: 'lien-he.html',    label: 'Liên hệ',    key: 'contact' }
];

const PENDING = 'Đang cập nhật';

const LOGO = `
<svg viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="20" cy="20" r="20" fill="#1F4D3A"/>
  <path d="M20 30c0-8 3.5-13.5 10-16-1 7.5-4.5 13-10 16Z" fill="#C9A54C"/>
  <path d="M20 30c0-6-2.5-10.5-8-13 0 6.5 3 11 8 13Z" fill="#FAFAF7"/>
</svg>`;

/* ---------- tiện ích ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const telHref  = () => SITE.phone ? `tel:${SITE.phone}` : '';
const zaloHref = () => SITE.zalo || (SITE.phone ? `https://zalo.me/${SITE.phone}` : '');

function brandHTML() {
    return `<a class="brand" href="index.html" aria-label="${SITE.fullName} — Trang chủ">
        ${LOGO}
        <span class="brand-text"><strong>${SITE.shortName}</strong><small>${SITE.tagline}</small></span>
    </a>`;
}

function socialHTML() {
    const items = [
        SITE.facebook && `<a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>`,
        SITE.youtube  && `<a href="${SITE.youtube}" target="_blank" rel="noopener" aria-label="YouTube"><i class="fab fa-youtube"></i></a>`,
        zaloHref()    && `<a href="${zaloHref()}" target="_blank" rel="noopener" aria-label="Zalo"><span class="zalo-text">Zalo</span></a>`
    ].filter(Boolean);
    return items.length ? `<div class="social">${items.join('')}</div>` : '';
}

/* ---------- header ---------- */
function renderHeader(page) {
    const el = $('#site-header');
    if (!el) return;
    el.className = 'site-header';
    el.innerHTML = `
    <div class="container header-inner">
        ${brandHTML()}
        <nav class="site-nav" id="site-nav" aria-label="Điều hướng chính">
            <ul>${NAV.map(n => `<li><a href="${n.href}"${n.key === page ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}</ul>
        </nav>
        <div class="header-actions">
            <div class="lang" aria-label="Ngôn ngữ">
                <span>VN</span><span class="sep">/</span><span class="lang-off" title="Phiên bản tiếng Anh sắp ra mắt">EN</span>
            </div>
            <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Mở menu"><span></span></button>
        </div>
    </div>`;

    const toggle = $('.nav-toggle', el), nav = $('#site-nav', el);
    const setOpen = open => {
        toggle.setAttribute('aria-expanded', open);
        toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
        nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', e => e.key === 'Escape' && setOpen(false));
    $$('a', nav).forEach(a => a.addEventListener('click', () => setOpen(false)));

    const onScroll = () => el.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- footer ---------- */
function renderFooter() {
    const el = $('#site-footer');
    if (!el) return;
    el.className = 'site-footer';
    const phone = SITE.phone ? `<a href="${telHref()}">${SITE.phoneText || SITE.phone}</a>` : PENDING;
    const email = SITE.email ? `<a href="mailto:${SITE.email}">${SITE.email}</a>` : PENDING;
    el.innerHTML = `
    <div class="container">
        <div class="footer-grid">
            <div>
                ${brandHTML()}
                <p>Nghiên cứu, nhân giống và sản xuất cây có múi theo quy trình chuẩn — mang đến giống cây khỏe và nông sản an toàn.</p>
                ${socialHTML()}
            </div>
            <div>
                <h4>Liên kết</h4>
                <ul>${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
            </div>
            <div>
                <h4>Liên hệ</h4>
                <ul class="footer-contact">
                    <li><i class="fas fa-location-dot"></i><span>${SITE.address || PENDING}</span></li>
                    <li><i class="fas fa-phone"></i><span>${phone}</span></li>
                    <li><i class="fas fa-envelope"></i><span>${email}</span></li>
                    <li><i class="fas fa-clock"></i><span>${SITE.hours || PENDING}</span></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© ${new Date().getFullYear()} ${SITE.fullName}. Bảo lưu mọi quyền.</p>
            <p>${SITE.credit}</p>
        </div>
    </div>`;
}

/* ---------- nút liên hệ nổi ---------- */
function renderFloat() {
    const href = zaloHref() || telHref();
    if (!href) return;
    const a = document.createElement('a');
    a.className = 'float-contact';
    a.href = href;
    if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
    a.innerHTML = `<i class="fas fa-comment-dots"></i><span>${zaloHref() ? 'Nhắn Zalo' : 'Gọi ngay'}</span>`;
    a.setAttribute('aria-label', zaloHref() ? 'Nhắn tin Zalo' : 'Gọi điện');
    document.body.appendChild(a);
}

/* ---------- điền dữ liệu SITE vào trang: data-site="key" ---------- */
function fillSiteData() {
    $$('[data-site]').forEach(el => {
        const key = el.dataset.site;
        const v = SITE[key];
        if (key === 'phone') {
            el.innerHTML = SITE.phone ? `<a href="${telHref()}">${SITE.phoneText || SITE.phone}</a>` : PENDING;
        } else if (key === 'email') {
            el.innerHTML = SITE.email ? `<a href="mailto:${SITE.email}">${SITE.email}</a>` : PENDING;
        } else {
            el.textContent = v || el.dataset.fallback || PENDING;
        }
    });
    $$('[data-social]').forEach(el => { el.innerHTML = socialHTML() || `<p>${PENDING}</p>`; });

    // Nút "Đặt hàng": ưu tiên Zalo, sau đó gọi điện, cuối cùng về trang Liên hệ
    $$('[data-order]').forEach(a => {
        const z = zaloHref(), t = telHref();
        if (z) { a.href = z; a.target = '_blank'; a.rel = 'noopener'; }
        else if (t) { a.href = t; }
        else { a.href = `lien-he.html?sp=${encodeURIComponent(a.dataset.order)}#form`; }
    });
}

/* ---------- video hero: chỉ tải trên màn hình lớn ---------- */
function initHeroVideo() {
    const v = $('.hero-video');
    if (!v) return;
    const conn = navigator.connection;
    const ok = window.matchMedia('(min-width: 1024px)').matches
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        && !(conn && (conn.saveData || /2g/.test(conn.effectiveType || '')));
    if (!ok) { v.remove(); return; }
    v.src = v.dataset.src;
    v.play().catch(() => {});
}

/* ---------- scroll-spy cho menu nội bộ ---------- */
function initSubnav() {
    const links = $$('.subnav a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
            if (en.isIntersecting) {
                links.forEach(l => l.classList.remove('is-active'));
                map.get(en.target.id)?.classList.add('is-active');
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); s && io.observe(s); });
}

/* ---------- form liên hệ ---------- */
function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;
    const status = $('.form-status', form);
    const sp = new URLSearchParams(location.search).get('sp');
    if (sp) form.subject.value = `Đặt hàng: ${sp}`;

    const show = (msg, ok) => { status.textContent = msg; status.className = `form-status ${ok ? 'is-ok' : 'is-err'}`; };

    form.addEventListener('submit', async e => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        const data = Object.fromEntries(new FormData(form));

        if (SITE.formEndpoint) {
            const btn = $('button[type="submit"]', form);
            btn.disabled = true;
            try {
                const res = await fetch(SITE.formEndpoint, {
                    method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form)
                });
                if (!res.ok) throw new Error();
                form.reset();
                show('Cảm ơn bạn! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.', true);
            } catch {
                show('Chưa gửi được tin nhắn. Vui lòng thử lại hoặc liên hệ qua điện thoại.', false);
            } finally { btn.disabled = false; }
            return;
        }

        if (SITE.email) {
            const body = `Họ tên: ${data.name}\nEmail: ${data.email}\nĐiện thoại: ${data.phone || '—'}\n\n${data.message}`;
            location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(data.subject || 'Liên hệ từ website')}&body=${encodeURIComponent(body)}`;
            show('Ứng dụng email của bạn đã được mở để gửi tin nhắn.', true);
        } else {
            show('Biểu mẫu đang được thiết lập. Vui lòng liên hệ qua điện thoại.', false);
        }
    });
}

/* ---------- khởi chạy ---------- */
document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    renderHeader(page);
    renderFooter();
    renderFloat();
    fillSiteData();
    initHeroVideo();
    initSubnav();
    initContactForm();
});

{
const D = window.TIEN_DO, C = window.CAU_HINH || {}
const $ = id => document.getElementById(id)
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const pct = i => { const p = i.d / i.n * 100; return p > 99 && i.d < i.n ? 99 : Math.round(p) }
// Tên file hoặc mã lẻ không cần dịch, nên từ 99,5% trở lên coi là xong.
const state = i => i.d / i.n >= .995 ? 'done' : i.d / i.n >= .15 ? 'doing' : 'wait'
// Nền tối là mặc định; nhớ lựa chọn của người xem.
const root = document.documentElement
const label = () => { const t = root.dataset.theme === 'light' ? 'tối' : 'sáng'; $('doi-nen').ariaLabel = $('doi-nen').title = `Chuyển sang nền ${t}` }
$('doi-nen').onclick = () => {
  const light = root.dataset.theme !== 'light'
  if (light) root.dataset.theme = 'light'; else delete root.dataset.theme
  try { localStorage.setItem('giao-dien', light ? 'light' : 'dark') } catch {}
  label()
}
label()
const NAME = { done: 'Đã dịch', doing: 'Đang dịch', wait: 'Chưa dịch' }
const vn = n => n.toLocaleString('vi-VN')
const count = (a, s) => a.filter(i => state(i) === s).length

const chDone = count(D.story, 'done'), uiDone = count(D.ui, 'done'), evDone = count(D.event, 'done')
$('ngay').textContent = D.updated
$('tom-tat').textContent = `Bản dịch do người hâm mộ làm cho NIKKE trên PC. Đã có ${chDone} chương cốt truyện chính và phần lớn menu, nút bấm. Đa số sự kiện và truyện riêng của Nikke vẫn là tiếng Anh.`
$('so-lieu').innerHTML = [
  [`${chDone}/${D.story.length}`, 'chương cốt truyện chính đã dịch'],
  [`${uiDone}/${D.ui.length}`, 'phần giao diện đã dịch'],
  [`${evDone}/${D.event.length}`, 'truyện sự kiện đã dịch'],
  [`${Math.round(D.total.d / D.total.n * 100)}%`, `toàn bộ chữ trong game (${vn(D.total.d)} trên ${vn(D.total.n)} câu)`],
].map(([a, b]) => `<div><dt>${b}</dt><dd>${a}</dd></div>`).join('')

const GROUPS = [
  ['story', 'Cốt truyện chính', 'Mỗi ô là một chương'],
  ['ui', 'Giao diện', 'Những gì bạn thấy khi bấm quanh game'],
  ['char', 'Chuyện về các Nikke', 'Lời thoại, tin nhắn, truyện riêng'],
  ['event', 'Truyện sự kiện', 'Cốt truyện của từng sự kiện, giữ tên gốc để dễ tìm'],
]
const IMG = {'story':'cot-truyen','ui':'giao-dien','char':'nhan-vat','event':'su-kien'}
let filter = 'all', q = '', open = false
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
const row = i => `<div class="row ${state(i)}"><div><b>${esc(i.name)}</b>${i.desc ? `<small>${esc(i.desc)}</small>` : ''}</div><span class="tag">${NAME[state(i)]}</span><div class="bar"><i style="--p:${pct(i)}%"></i><span class="pct">${pct(i)}%</span></div></div>`

function draw() {
  const all = GROUPS.flatMap(g => D[g[0]])
  $('loc').innerHTML = [['all', 'Tất cả', all.length], ...Object.keys(NAME).map(s => [s, NAME[s], count(all, s)])]
    .map(([k, t, n]) => `<button type="button" data-k="${k}" aria-pressed="${k === filter}">${t} (${n})</button>`).join('')
  const html = GROUPS.map(([g, title, desc]) => {
    const list = D[g].filter(i => (filter === 'all' || state(i) === filter) &&
      (!q || plain(`${g === 'story' ? 'chuong ' : ''}${i.name} ${i.desc} ${title}`).includes(plain(q))))
    if (!list.length) return ''
    const cut = g === 'event' && !open && !q && list.length > 12
    const body = g === 'story'
      ? `<ul class="chaps">${list.map(i => `<li class="${state(i)}" title="Chương ${i.name}: ${NAME[state(i)]}" aria-label="Chương ${i.name}: ${NAME[state(i)]}">${i.name}</li>`).join('')}</ul>`
      : `<div class="rows">${(cut ? list.slice(0, 12) : list).map(row).join('')}</div>${cut ? `<button type="button" class="more" id="them">Xem đủ ${list.length} sự kiện</button>` : ''}`
    return `<section class="group"><header class="${g}"><img src="anh/${IMG[g]}.webp" alt="" loading="lazy"><h3>${title}</h3><p>${desc}</p><b>Đã dịch ${count(D[g], 'done')}/${D[g].length}</b></header>${body}</section>`
  }).join('')
  $('bang').innerHTML = html || '<p class="none">Không có mục nào khớp. Thử từ khác hoặc chọn Tất cả.</p>'
}
$('loc').onclick = e => { const b = e.target.closest('button'); if (b) { filter = b.dataset.k; draw(); $('loc').querySelector(`[data-k=${filter}]`).focus() } }
$('tim').oninput = e => { q = e.target.value.trim(); draw() }
$('bang').onclick = e => { if (e.target.id === 'them') { open = true; draw() } }
draw()

// Link tải: cấu hình tay, nếu không thì lấy bản phát hành mới nhất của repo.
const show = (url, text) => { $('nut-tai').href = url; $('nut-tai').hidden = false; $('tai-mo-ta').textContent = text }
const user = location.hostname.match(/^(.+)\.github\.io$/i)?.[1]
const repo = C.repo || (user ? `${user}/${location.pathname.split('/')[1] || location.hostname}` : '')
const missing = 'Bản tải chưa được đăng. Bạn quay lại sau nhé.'
if (/^https:\/\//.test(C.linkTai || '')) show(C.linkTai, 'Dành cho NIKKE trên Windows.')
else if (repo) fetch(`https://api.github.com/repos/${repo}/releases/latest`)
  .then(r => { if (r.status === 404) return null; if (!r.ok) throw r.status; return r.json() })
  .then(r => {
    const f = r?.assets?.find(a => /\.exe$/i.test(a.name))
    if (!f) { $('tai-mo-ta').textContent = missing; return }
    show(f.browser_download_url, `${r.name || r.tag_name}. Dành cho Windows, đăng ngày ${new Date(r.published_at).toLocaleDateString('vi-VN')}, nặng ${Math.round(f.size / 1048576)} MB.`)
  })
  .catch(() => show(`https://github.com/${repo}/releases/latest`, 'Mở trang tải trên GitHub rồi chọn file .exe.'))
else $('tai-mo-ta').textContent = missing

}

// Đọc bản dịch (chỉ đọc) và ghi lại data.js cho trang web. Chạy: node cap-nhat.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const root = new URL('../', import.meta.url)
const json = p => JSON.parse(readFileSync(new URL(p, root), 'utf8').replace(/^\uFEFF/, ''))

// [nhóm, tên hiện trên trang, mô tả, các bảng]
const TABLES = [
  ['ui', 'Nút bấm, menu và thông báo', 'Mọi thứ bạn chạm vào ở sảnh, đội hình, cài đặt', ['System']],
  ['ui', 'Hướng dẫn chơi', 'Các bước chỉ dẫn cho người mới', ['Tutorial']],
  ['ui', 'Nhiệm vụ', 'Nhiệm vụ chính, phụ, hằng ngày, thành tựu', ['MainQuest', 'SubQuest', 'Trigger', 'Dispatch2']],
  ['ui', 'Kỹ năng', 'Mô tả kỹ năng của Nikke', ['Skill', 'SurfaceSkill']],
  ['ui', 'Vật phẩm và cửa hàng', 'Tên, công dụng vật phẩm, gói nạp', ['Item', 'InAppShopProduct']],
  ['ui', 'Tên màn và kẻ địch', 'Nhãn màn chơi, thông tin Rapture', ['Stage', 'Monster']],
  ['ui', 'Tiền đồn và mặt đất', 'Công trình, khám phá, chế độ chơi riêng', ['Outpost', 'Surface', 'EvaSystem', 'Lycoris']],
  ['ui', 'Trang phục, nhạc, hình nền', 'Mô tả đồ sưu tầm', ['CharacterCostume', 'Bgm', 'LiveWallpaper']],
  ['ui', 'Huy hiệu và hồ sơ', 'Đồ trang trí hồ sơ người chơi', ['Profile']],
  ['ui', 'Tài liệu nhặt được', 'Nhật ký, thư từ, bản ghi rải rác trên bản đồ', ['Memorial']],
  ['ui', 'Màn hình sự kiện', 'Menu sự kiện, trò chơi nhỏ, truyện tương tác', ['Event']],
  ['char', 'Lời thoại của Nikke', 'Câu nói ở sảnh, khi chiến đấu, khi nhận quà', ['Character']],
  ['char', 'Tư vấn', 'Các buổi trò chuyện tăng thân thiết', ['Counseling']],
  ['char', 'Truyện riêng từng Nikke', 'Mở dần theo độ thân thiết', ['NikkeEpisode']],
  ['char', 'Tin nhắn', 'Tin nhắn Nikke gửi cho Chỉ huy', ['SuddenMessage']],
  ['char', 'Chuyện bất chợt', 'Mẩu chuyện ngắn ở Tiền đồn', ['SuddenStory']],
  ['char', 'Ngoại truyện', 'Các câu chuyện bên lề', ['SideStory']],
]
const EVENTS = { absolute: 'ABSOLUTE', acpuhohoholdit: 'A.C.P.U.! HO HO HOLD IT!', arkguardian: 'ARK GUARDIAN', arkranger: 'ARK RANGER', beautyfullshot: 'BEAUTY FULL SHOT', boomtheghost: 'BOOM! THE GHOST!', coinrushshowdown: 'COIN RUSH SHOWDOWN', coinsinrush: 'COINS IN RUSH', footstepwalkrun: 'FOOTSTEP, WALK, RUN', goddessfall: 'GODDESS FALL', goldencoinrush: 'GOLDEN COIN RUSH', icedragonsaga: 'ICE DRAGON SAGA', lastkingdom: 'LAST KINGDOM', marian: 'Sự kiện về Marian', neverland: 'NEVERLAND', oldtales: 'OLD TALES', overzone: 'OVER ZONE', projectmatis: 'PROJECT MATIS', redash: 'RED ASH', seayouagain: 'SEA, YOU, AGAIN', staranis: 'STAR ANIS', terminusticket: 'TERMINUS TICKET', twoxtwolove: '2X2 LOVE', unbreakablesphere: 'UNBREAKABLE SPHERE', wavetoyou: 'WAVE TO YOU', alonesurvivor: 'ALONE SURVIVOR', arcanearchive: 'ARCANE ARCHIVE', bitterspice: 'BITTER SPICE', blankticket: 'BLANK TICKET', bluewaterisland: 'BLUEWATER ISLAND', boomsday: 'BOOMS DAY', bowwowparadise: 'BOW-WOW PARADISE', brandnewyear: 'BRAND NEW YEAR', bsideidol: 'B-SIDE IDOL', cherryblossom: 'CHERRY BLOSSOM', chocolateplease: 'CHOCOLATE, PLEASE!', claymore: 'CLAY, MORE!', colorless: 'COLORLESS', darkhero: 'D.ARK HERO', dazzlingcupid: 'DAZZLING CUPID', dirtybackyard: 'DIRTY BACKYARD', doutsiders: 'D-OUTSIDERS', enterheaven: 'ENTER HEAVEN', fatalmaid: 'FATAL MAID', firstaffection: 'FIRST AFFECTION', foolburstday: 'FOOL BURST DAY', foolmetalpanic: 'FOOL METAL PANIC!', forrest: 'FOR REST', freezeacpu: 'FREEZE! A.C.P.U.!', fullfoolday: 'FULL FOOL DAY', goldenship: 'GOLDEN SHIP', goninjathief: 'GO! NINJA THIEF!', goodworld: 'GOOD WORLD', greatvillainunion: 'GREAT VILLAIN UNION', hightechtoy: 'HIGHTECH TOY', jinxplayer: 'JINX PLAYER', juveniledays: 'JUVENILE DAYS', killthelord: 'KILL THE LORD', liarsend: "LIAR'S END", lifeagain: 'LIFE AGAIN', lionheart: 'LION HEART', littlewitchtrick: 'LITTLE WITCH TRICK', lordforjustice: 'LORD, FOR JUSTICE', ltk: 'L.T.K', maidinvalentine: 'MAID IN VALENTINE', miraclesnow: 'MIRACLE SNOW', mostbeautifulmaid: 'MOST BEAUTIFUL MAID', newflavor: 'NEW FLAVOR', newyearnewsword: 'NEW YEAR, NEW SWORD', nocallerid: 'NO CALLER ID', nonsensered: 'NONSENSE RED', nyanyaparadise: 'NYA NYA PARADISE', onemoretime: 'ONE MORE TIME', outofuniform: 'OUT OF UNIFORM', overthehorizon: 'OVER THE HORIZON', perfectmaid: 'PERFECT MAID', phantomthiefvsdetective: 'PHANTOM THIEF VS DETECTIVE', queensorder: "QUEEN'S ORDER", romanticvalentine: 'ROMANTIC VALENTINE', schooloflock: 'SCHOOL OF LOCK', secretgarden: 'SECRET GARDEN', sineditor: 'SIN EDITOR', skyontherock: 'SKY ON THE ROCK', trueflavor: 'TRUE FLAVOR', wisdomspring: 'WISDOM SPRING', yesmycommander: 'YES, MY COMMANDER' }
const COLLAB = 'Các sự kiện hợp tác với game, anime khác'

const groups = { ui: new Map(), story: new Map(), event: new Map(), char: new Map() }
const byTable = {}
for (const [g, name, desc, tables] of TABLES) {
  const it = { name, desc, n: 0, d: 0 }
  groups[g].set(name, it)
  for (const t of tables) byTable['Locale_' + t] = it
}
const get = (g, name, desc = '') => {
  if (!groups[g].has(name)) groups[g].set(name, { name, desc, n: 0, d: 0 })
  return groups[g].get(name)
}
function place(table, key) {
  if (byTable[table]) return byTable[table]
  let x
  if (table === 'Locale_MainScenario' && (x = key.match(/^d_main_(\d+)/))) return get('story', String(+x[1]))
  if ((x = key.match(/^event_([a-z]+)/))) {
    if (x[1] === 'ce' || x[1] === 'exnii') return get('event', COLLAB)
    const id = x[1] === 'usphere' ? 'unbreakablesphere' : x[1]
    if (EVENTS[id]) return get('event', EVENTS[id])
    console.warn('Sự kiện chưa có tên, thêm vào EVENTS:', id)
    return get('event', id.toUpperCase())
  }
  if (/^m_main/.test(key)) return byTable.Locale_SuddenMessage
  if (/^snowfall/.test(key)) return get('event', 'SNOWFALL OASIS')
  if (/^[md]_subquest/.test(key)) return get('char', 'Truyện nhiệm vụ phụ', 'Lời thoại khi làm nhiệm vụ phụ')
  return get('char', 'Mẩu truyện khác', 'Lời thoại trong trò chơi nhỏ, tiếng vọng và đoạn lẻ')
}

let n = 0, d = 0
for (const p of json('translations.json').parts)
  for (const r of json(`translations.json.parts/${p.rows}.json`)) {
    // Bỏ dòng chỉ có dấu câu, số hoặc biến: chúng không cần dịch.
    if (!/\p{L}/u.test(r.key.replace(/<[^>]+>|\{[^}]*\}/g, ''))) continue
    const loc = r.source_ref?.locator ?? '', i = loc.indexOf(':')
    const it = place(loc.slice(0, i), loc.slice(i + 1))
    it.n++; n++
    if (r.value) { it.d++; d++ }
  }
const now = new Date()
const out = {
  updated: [now.getDate(), now.getMonth() + 1, now.getFullYear()].map(v => String(v).padStart(2, '0')).join('/'),
  total: { n, d },
  ui: [...groups.ui.values()],
  story: [...groups.story.values()].sort((a, b) => a.name - b.name),
  event: [...groups.event.values()].sort((a, b) => b.d / b.n - a.d / a.n || a.name.localeCompare(b.name)),
  char: [...groups.char.values()],
}
writeFileSync(new URL('data.js', import.meta.url), 'window.TIEN_DO = ' + JSON.stringify(out, null, 1) + '\n')
console.log(`Đã cập nhật: ${d}/${n} câu (${(d / n * 100).toFixed(1)}%)`)

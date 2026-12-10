const youtube = (id, title, role = 'ตัดต่อ') => ({
  title, role,
  url: `https://www.youtube.com/watch?v=${id}`,
  embed: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
  thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
});
const videoFile = (id, title, thumb, resolution = '1080p') => ({
  title,
  thumb,
  url: `https://video.wixstatic.com/video/f847fa_${id}/${resolution}/mp4/file.mp4`,
  file: true,
});
const hostedShort = (platform, id, title, url, version = '') => {
  const asset = `assets/${platform}-${id}`;
  const file = `${asset}.mp4${version}`;
  return { title, url: url ?? file, file, thumb: `${asset}.jpg${version}`, vertical: true };
};
const hostedTiktok = (account, id, title) =>
  hostedShort('tiktok', id, title, `https://www.tiktok.com/@${account}/video/${id}`);
const efinanceTiktok = (id, title) => hostedTiktok('efinancethai.com', id, title);
const hostedFacebook = (id, title) =>
  hostedShort('facebook', id, title, `https://www.facebook.com/reel/${id}/`);
const tiktokSample = (id, number) =>
  efinanceTiktok(id, `วัยรุ่น 2024 เค้าลงทุนอะไรกัน · คลิป ${number}`);

const interviews = [
  youtube('MmGQHRea1yo', 'The Vision · GABLE กับการเปลี่ยนองค์กรสู่ AI-Powered'),
  youtube('8taYzC_aom4', 'ลอกการบ้านพี่นุช · สร้างอิสรภาพทางการเงินใน 6 ปี'),
  youtube('X8YyxU4B_Q8', 'ลงทุนให้หลังเกษียณมีเงินใช้ · CK Cheong'),
  youtube('_mIMzcjDU9E', 'The Vision · เจาะอนาคต JPARK'),
  youtube('wbmybQcgSKI', 'บิตคอยน์เกิดมาทำไม · อ.ตั๊ม พิริยะ'),
  youtube('y8WLoAqWOuM', 'คนส่วนใหญ่เจ๊งหุ้น เพราะเข้าใจผิด · กวี ชูกิจเกษม'),
  youtube('LqLt_v1mDsU', 'ลอกการบ้านพี่กวี · อิสรภาพทางการเงินแบบมนุษย์เงินเดือน'),
  youtube('fR-hKjH_nvU', 'Executive Talk Special · GUNKUL กับธุรกิจพลังงาน'),
];
const shortGroups = [
  {
    title: 'TikTok · efinanceThai',
    role: 'คิดประเด็น · ถ่ายทำ · ตัดต่อ',
    videos: [
      tiktokSample('7442193409877560583', 1),
      tiktokSample('7446404801581141266', 2),
      tiktokSample('7449961072221506832', 3),
    ],
  },
  {
    title: 'ESG: Care to Heal · efinanceThai',
    role: 'ถ่ายทำและจัดแสงช็อตพิธีกร',
    videos: [
      {
        title: 'TOMS ขาย 1 แจก 1 ทำไมไม่เจ๊ง?',
        url: 'https://www.tiktok.com/@efinancethai.com/video/7715413084634025234',
        embed: 'https://www.tiktok.com/player/v1/7715413084634025234',
        thumb: 'assets/tiktok-7715413084634025234.jpg',
      },
    ],
  },
  {
    title: 'AI-Assisted Video · เทคมีที่มา',
    role: 'เรียงประเด็น · เขียนพรอมต์ · พากย์เสียง · ใช้ AI ตัดต่อ',
    videos: [
      hostedTiktok('techmeeteema', '7713325913819139335', 'ถ้า SpaceX ย้าย Data Center ขึ้นอวกาศ'),
      hostedShort('techmeeteema', 'ep03-nasdaq', 'Nasdaq เปิดเทรดหุ้นวันละ 23 ชั่วโมง คนไทยเทรดได้กี่โมง?', undefined, '?v=12'),
      hostedShort('techmeeteema', 'ep04-kyber-galaxy', 'NVIDIA จับมือ SpaceX เปิดตัว Kyber Galaxy ระบบ AI สำหรับ Data Center ในอวกาศ', undefined, '?v=12'),
    ],
  },
  {
    title: 'ตัวอย่างคลิปตัดจาก Long-form Video',
    role: 'ตัดต่อ',
    videos: [
      efinanceTiktok('7437141815515548946', 'อะไรที่ทำให้กล้า ขณะที่คนอื่นกลัว'),
      efinanceTiktok('7369416781494078721', 'CK Cheong ลงทุนอะไรบ้าง นอกจาก Fastwork'),
      efinanceTiktok('7421754526912285973', 'Analyst meeting เอาเปรียบรายย่อย'),
    ],
  },
  {
    title: 'ตัวอย่างคลิปตัดจากไลฟ์สตรีม',
    role: 'ตัดต่อ',
    videos: [
      hostedFacebook('3121994328100116', 'ทำไม Intel ถึงกลายเป็นเสาหลักแห่งการผลิตชิปอเมริกา'),
      hostedFacebook('1190650873230388', 'ทองคำทะลุ 5,000 เหรียญ! บาทละแสน…ลุ้นได้ไหม'),
      efinanceTiktok('7632311100800961813', 'หุ้นแบงก์ตึงแล้ว ยังมีตัวไหนน่าเก็บ?'),
    ],
  },
  {
    title: 'ตัวอย่างคลิปสั้นสำหรับ TikTok',
    role: 'ตัดต่อจากฟุตเทจที่ได้รับ',
    videos: [
      efinanceTiktok('7301177409485671686', 'เปิดตัวเบียร์คาราบาว-ตะวันแดง CBG ได้ยังไง?'),
      efinanceTiktok('7293761816688200965', 'บัตรเครดิตอันดับ 1 ในตลาดหุ้นไทย'),
      efinanceTiktok('7300439611283737861', 'เงินเฟ้อติดลบ แต่ทำไมของยังแพง'),
    ],
  },
];
const otherGroups = [
  {
    title: 'F1 Money · Live Stream Production',
    role: 'กำหนดประเด็น · คัดเลือกและประสานงานแขกรับเชิญ · เตรียมคำถาม · ควบคุมการถ่ายทอดสด · ตัดต่อคลิปสั้น',
    videos: [
      youtube('mC6xPLsvZa8', 'ปิดงบ Q3/69 · สุวัฒน์ สินสาฎก'),
      youtube('s83uaY138IE', 'เจาะลึก CPAXT–CPALL · กำพล อัครวรินทร์ชัย'),
    ],
  },
  {
    title: 'Event Highlight Video', role: 'ถ่ายทำ · ตัดต่อ',
    videos: [
      youtube('xmZyhPVWKwM', 'GOTA ชวนมาเรียน'),
      youtube('I4dC4_xxxvo', 'GOTA Trade Camp 2 · Highlight'),
    ],
  },
  {
    title: 'คลิปโปรโมต · Yok Flower Cake',
    role: 'ทำคลิปโปรโมต',
    videos: [
      videoFile('472071f336ce41089ff2ade09d45f72a', 'โปรโมตคลาสทำเค้กบีบดอกไม้', 'assets/cake-class-promo.jpg', '720p'),
    ],
  },
  {
    title: 'งานดาราและวิดีโอบันเทิง',
    videos: [
      ...[
        videoFile('129505b547064585ab0f745f4fc52bf3', 'โปรเจกต์วิดีโอ 1', 'assets/other-project-1.jpg'),
        videoFile('34981d5f3b014005b5e7056614c21d08', 'โปรเจกต์วิดีโอ 2', 'assets/other-project-2.jpg'),
        videoFile('4736ac73826048b2a59a2477c5b4da5e', 'โปรเจกต์วิดีโอ 3', 'assets/other-project-3.jpg'),
        videoFile('971f3b78fe1341c5b218326faf47c6f6', 'โปรเจกต์วิดีโอ 4', 'assets/other-project-4.jpg'),
      ].map(video => ({ ...video, role: 'ถ่ายทำ · ตัดต่อ' })),
      {
        ...videoFile('ef3c70e2248548e98959e236e98dbf27', 'รายการ Vlog', 'assets/celebrity-vlog.jpg'),
        role: 'ตัดต่อ',
      },
    ],
  },
  {
    title: 'Interview Production (Short)', role: 'ถ่ายทำ · ตัดต่อ',
    videos: [youtube('G0ACCxT9nyY', 'ใช้ EA หรือเทรดมือมากกว่ากัน'), youtube('6T1kRluKKuU', 'เคยเสียมากที่สุดเท่าไหร่')],
  },
  {
    title: 'มิวสิกวิดีโอ',
    role: 'แสดงในมิวสิกวิดีโอ',
    videos: [youtube('fwH6IVpECDI', "ล้า · Bird’s Eye View")],
  },
];

const viewer = document.querySelector('#viewer');
const content = document.querySelector('#viewer-content');
const original = document.querySelector('#original-link');

function show(entry, event) {
  if (typeof viewer.showModal !== 'function' || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();

  document.querySelector('#viewer-title').textContent = entry.title;
  original.href = entry.url;
  let media;
  if (entry.photo) {
    media = new Image();
    media.src = entry.url;
    media.alt = entry.title;
  } else if (entry.file) {
    media = document.createElement('video');
    media.src = typeof entry.file === 'string' ? entry.file : entry.url;
    if (entry.thumb) media.poster = entry.thumb;
    media.controls = true;
    media.playsInline = true;
  } else {
    media = document.createElement('iframe');
    media.src = entry.embed;
    media.title = entry.title;
    media.allow = 'encrypted-media; picture-in-picture; fullscreen';
    media.allowFullscreen = true;
  }
  if (entry.vertical) media.className = 'vertical';
  content.replaceChildren(media);
  viewer.showModal();
}
document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => content.replaceChildren());

function card(entry, showRole = true) {
  const article = document.createElement('article');
  article.className = 'video-card';

  const link = document.createElement('a');
  link.className = 'preview';
  link.href = entry.url;
  link.setAttribute('aria-label', `เปิดวิดีโอ ${entry.title}`);
  link.addEventListener('click', event => show(entry, event));

  if (entry.thumb) {
    const thumb = new Image();
    thumb.src = entry.thumb;
    thumb.alt = '';
    thumb.loading = 'lazy';
    thumb.addEventListener('error', () => thumb.remove());
    link.append(thumb);
  }
  const play = document.createElement('span');
  play.textContent = '▶';
  play.setAttribute('aria-hidden', 'true');
  link.append(play);

  const copy = document.createElement('div');
  copy.className = 'card-copy';
  const title = document.createElement('strong');
  title.textContent = entry.title;
  copy.append(title);
  if (showRole && entry.role) {
    const credit = document.createElement('small');
    credit.textContent = entry.role;
    copy.append(credit);
  }
  article.append(link, copy);
  return article;
}

function renderGroups(groups, target, portrait = false) {
  if (!target) return;
  for (const group of groups) {
    const section = document.createElement('section');
    section.className = 'gallery-group';
    const title = document.createElement('h3');
    title.textContent = group.title;
    section.append(title);
    if (group.role) {
      const role = document.createElement('p');
      role.className = 'group-role';
      role.textContent = group.role;
      section.append(role);
    }
    const grid = document.createElement('div');
    grid.className = portrait ? 'video-grid portrait-videos' : 'video-grid';
    grid.append(...group.videos.map(video => card(portrait ? { ...video, vertical: true } : video, !group.role)));
    section.append(grid);
    target.append(section);
  }
}

document.querySelector('#long-gallery')?.append(...interviews.map(video => card({ ...video, role: 'จัดแสง · ถ่ายทำ · ตัดต่อ' })));
renderGroups(shortGroups, document.querySelector('#short-gallery'), true);
renderGroups(otherGroups, document.querySelector('#other-gallery'));

const photos = document.querySelector('#photo-gallery');
for (let number = 1; photos && number <= 20; number += 1) {
  const photo = { title: `ภาพถ่ายในพอร์ต ภาพที่ ${number}`, url: `assets/photo-${number}.jpg`, photo: true };
  const link = document.createElement('a');
  link.href = photo.url;
  link.addEventListener('click', event => show(photo, event));
  const img = new Image();
  img.src = photo.url;
  img.alt = photo.title;
  img.loading = 'lazy';
  link.append(img);
  photos.append(link);
}

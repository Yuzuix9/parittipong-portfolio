const youtube = (id, title, role = 'Video Editing') => ({
  title, role,
  url: `https://www.youtube.com/watch?v=${id}`,
  embed: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
  thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
});
const tiktok = (id, title) => ({
  title,
  url: `https://www.tiktok.com/player/v1/${id}`,
  embed: `https://www.tiktok.com/player/v1/${id}`,
  vertical: true,
});
const facebook = (id, title) => {
  const url = `https://www.facebook.com/reel/${id}/`;
  return {
    title, url, vertical: true,
    embed: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`,
  };
};
const videoFile = (id, title) => ({
  title,
  url: `https://video.wixstatic.com/video/f847fa_${id}/1080p/mp4/file.mp4`,
  file: true,
});
const hostedTiktok = (account, id, title) => ({
  title,
  url: `https://www.tiktok.com/@${account}/video/${id}`,
  file: `assets/tiktok-${id}.mp4`,
  thumb: `assets/tiktok-${id}.jpg`,
  vertical: true,
});
const tiktokSample = (id, number) =>
  hostedTiktok('efinancethai.com', id, `วัยรุ่น 2024 เค้าลงทุนอะไรกัน · คลิป ${number}`);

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
    role: 'Content Ideation · Shooting · Video Editing',
    videos: [
      tiktokSample('7442193409877560583', 1),
      tiktokSample('7446404801581141266', 2),
      tiktokSample('7449961072221506832', 3),
    ],
  },
  {
    title: 'AI-Assisted Video · Tech มี ที่มา',
    role: 'Scriptwriting · Voice-over · AI-Assisted Video Editing',
    videos: [
      hostedTiktok('techmeeteema', '7713325913819139335', 'ถ้า SpaceX ย้าย Data Center ขึ้นอวกาศ'),
    ],
  },
  {
    title: 'Livestream Cut', role: 'Video Editing',
    videos: [youtube('_qHb6zKqf6E', 'ตัวอย่างคลิปสั้นสัมภาษณ์ 2'), youtube('c2IZvW7ohW8', 'ตัวอย่างคลิปสั้นสัมภาษณ์ 1')],
  },
  {
    title: 'Long-form Highlight', role: 'Shooting · Video Editing',
    videos: [youtube('eyJqP8945TE', 'ตัวอย่างคลิปสั้นข่าว 2'), youtube('VYEJEjae3Zk', 'ตัวอย่างคลิปสั้นข่าว 1')],
  },
  {
    title: 'Financial Content', role: 'Video Editing',
    videos: [
      facebook('3121994328100116', 'คลิปการเงิน · Facebook Reels'),
      facebook('1190650873230388', 'คลิปการเงิน · Facebook Reels'),
      facebook('668607149669018', 'คลิปการเงิน · Facebook Reels'),
      tiktok('7467382231447670034', 'คลิปการเงิน · TikTok'),
      youtube('h0pE83PBAx4', 'ตัวอย่างคลิปสั้นข่าว 3'),
    ],
  },
];
const otherGroups = [
  {
    title: 'F1 Money · Live Stream Production',
    role: 'Guest Selection & Coordination · Interview Question Prep · Live Stream Operation · Short-form Video Editing',
    videos: [
      youtube('mC6xPLsvZa8', 'ปิดงบ Q3/69 · สุวัฒน์ สินสาฎก'),
      youtube('s83uaY138IE', 'เจาะลึก CPAXT–CPALL · กำพล อัครวรินทร์ชัย'),
    ],
  },
  {
    title: 'Event Highlight Video', role: 'Shooting · Video Editing',
    videos: [
      youtube('xmZyhPVWKwM', 'GOTA ชวนมาเรียน'),
      youtube('I4dC4_xxxvo', 'GOTA Trade Camp 2 · Highlight'),
    ],
  },
  {
    title: 'Other Projects', role: 'Shooting · Video Editing',
    videos: [
      videoFile('129505b547064585ab0f745f4fc52bf3', 'โปรเจกต์วิดีโอ 1'),
      videoFile('34981d5f3b014005b5e7056614c21d08', 'โปรเจกต์วิดีโอ 2'),
      videoFile('4736ac73826048b2a59a2477c5b4da5e', 'โปรเจกต์วิดีโอ 3'),
      videoFile('971f3b78fe1341c5b218326faf47c6f6', 'โปรเจกต์วิดีโอ 4'),
    ],
  },
  {
    title: 'Interview Production (Short)', role: 'Shooting · Video Editing',
    videos: [youtube('G0ACCxT9nyY', 'ใช้ EA หรือเทรดมือมากกว่ากัน'), youtube('6T1kRluKKuU', 'เคยเสียมากที่สุดเท่าไหร่')],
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
    const role = document.createElement('p');
    role.className = 'group-role';
    role.textContent = group.role;
    const grid = document.createElement('div');
    grid.className = portrait ? 'video-grid portrait-videos' : 'video-grid';
    grid.append(...group.videos.map(video => card(portrait ? { ...video, vertical: true } : video, false)));
    section.append(title, role, grid);
    target.append(section);
  }
}

document.querySelector('#long-gallery')?.append(...interviews.map(video => card(video)));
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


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
  youtube('kn8RiirO_7Y', 'The Vision · ยุค AI ไทยจะรอดไหม เจาะลึกมุมมอง INET'),
  youtube('MmGQHRea1yo', 'The Vision · GABLE กับการเปลี่ยนองค์กรสู่ AI-Powered'),
  youtube('8taYzC_aom4', 'ลอกการบ้านพี่นุช · สร้างอิสรภาพทางการเงินใน 6 ปี'),
  youtube('LqLt_v1mDsU', 'ลอกการบ้านพี่กวี · อิสรภาพทางการเงินแบบมนุษย์เงินเดือน'),
  youtube('X8YyxU4B_Q8', 'ลงทุนให้หลังเกษียณมีเงินใช้ · CK Cheong'),
  youtube('wbmybQcgSKI', 'บิตคอยน์เกิดมาทำไม · อ.ตั๊ม พิริยะ'),
  youtube('y8WLoAqWOuM', 'คนส่วนใหญ่เจ๊งหุ้น เพราะเข้าใจผิด · กวี ชูกิจเกษม'),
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
    title: 'วิดีโอที่ผลิตด้วย AI',
    role: 'เรียบเรียงเนื้อหา · เขียนพรอมต์ · พากย์เสียงเอง',
    videos: [
      hostedTiktok('techmeeteema', '7713325913819139335', 'ถ้า SpaceX ย้าย Data Center ขึ้นอวกาศ'),
      {
        title: 'GOT7 · 12 ปีที่เราโตมาด้วยกัน',
        url: 'https://www.tiktok.com/@parit.w/video/7718469167111785746',
        embed: 'https://www.tiktok.com/player/v1/7718469167111785746',
        thumb: 'assets/tiktok-7718469167111785746.jpg',
      },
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
const foodGroup = {
  title: 'วิดีโออาหาร',
  role: 'จัดแสง · จัดวางอาหาร · ถ่ายทำ · ตัดต่อ (งานทดสอบ)',
  videos: [{
    title: 'BINCHO · เมนูเดลิเวอรี',
    url: 'assets/bincho-delivery.mp4', thumb: 'assets/bincho-delivery.jpg?v=2', file: true,
  }],
};
const otherGroups = [
  {
    title: 'โมชั่นกราฟิก',
    role: 'สร้างแอนิเมชันโลโก้ธีมฮาโลวีน (งานทดสอบ)',
    videos: [{
      title: 'MAGURO · Halloween Logo Animation',
      url: 'assets/maguro-halloween.mp4', thumb: 'assets/maguro-halloween.jpg', file: true,
    }],
  },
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
      {
        ...videoFile('ef3c70e2248548e98959e236e98dbf27', 'รายการ Vlog', 'assets/celebrity-vlog.jpg'),
        role: 'ตัดต่อ',
      },
      ...[
        videoFile('129505b547064585ab0f745f4fc52bf3', 'บูม สุภาพร', 'assets/other-project-1.jpg'),
        videoFile('34981d5f3b014005b5e7056614c21d08', 'อาไท', 'assets/other-project-2.jpg'),
        videoFile('971f3b78fe1341c5b218326faf47c6f6', 'บอย พิษณุ', 'assets/other-project-4.jpg'),
      ].map(video => ({ ...video, role: 'ถ่ายทำ · ตัดต่อ' })),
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

let current;function show(entry, event) {
  if (typeof viewer.showModal !== 'function' || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  current=event.currentTarget;
  const list=[...current.parentElement.closest('.video-grid,#strip,#photo-gallery').querySelectorAll('a')];
  const i=list.indexOf(current);
  document.querySelector('#counter').textContent=(i+1)+' / '+list.length;
  for(const [id,offset] of [['prev',-1],['next',1]]){
    const b=document.getElementById(id);b.disabled=list.length===1;
    b.onclick=()=>list[(i+offset+list.length)%list.length].click()
  }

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
    media.playsInline = true; media.autoplay=true;
  } else {
    media = document.createElement('iframe');
    media.src = entry.embed;
    media.title = entry.title;
    media.allow = 'encrypted-media; picture-in-picture; fullscreen';
    media.allowFullscreen = true;
  }
  if (entry.vertical) media.className = 'vertical';
  content.replaceChildren(media);
  if(!viewer.open)viewer.showModal();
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

const photos = document.querySelector('#photo-gallery');
for (let number = 5; photos && number <= 20; number += 1) {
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

const strip=document.querySelector('#strip');
const featured=[
 {...interviews[0],title:'The Vision · INET',role:'จัดแสง · ถ่ายทำ · ตัดต่อ',thumb:interviews[0].thumb.replace('hqdefault','hq3')},
 {...shortGroups[0].videos[2],title:'Better Trade 2024',role:'คิดประเด็น · ถ่ายทำ · ตัดต่อ',thumb:'assets/still1.jpg'},
 {...shortGroups[3].videos[1],title:'CK Cheong',role:'จัดแสง · ถ่ายทำ · ตัดต่อ',thumb:'assets/still0.jpg'},
 {...shortGroups[3].videos[0],title:'กวี ชูกิจเกษม',role:'จัดแสง · ถ่ายทำ · ตัดต่อ',thumb:'assets/still2.jpg'}
];
featured.forEach(entry=>{
 const a=card(entry);
 a.querySelector('img').loading='eager';strip.append(a);
});

document.querySelector('#long-gallery').append(...interviews.map(v=>card({...v,role:'จัดแสง · ถ่ายทำ · ตัดต่อ'})));
renderGroups([...shortGroups, foodGroup],document.querySelector('#short-gallery'),true);
renderGroups(otherGroups,document.querySelector('#other-gallery'));
function jump(){
 const id=location.hash.slice(1);
 if(id==='training')document.getElementById(id).open=true;
 if(id==='photography')photos.closest('details').open=true;
 if(['training','long-form','short-form','other-works','photography'].includes(id))document.getElementById(id).scrollIntoView({behavior:'instant'});
}
// Let the initial fragment settle without competing smooth scrolls.
if (location.hash) {
  const root = document.documentElement;
  root.style.scrollBehavior = 'auto';
  jump();
  window.addEventListener('load', () => {
    jump();
    requestAnimationFrame(() => root.style.removeProperty('scroll-behavior'));
  }, {once:true});
}
window.addEventListener('hashchange',jump);
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};

const tone=document.querySelector('#tone');
tone.onclick=()=>tone.setAttribute('aria-pressed',document.body.classList.toggle('night'));
function track(){
 const d=document.documentElement;document.querySelector('#progress').style.transform='scaleX('+scrollY/Math.max(1,d.scrollHeight-innerHeight)+')';
}
addEventListener('scroll',track,{passive:true});track();
function halftone(){
const css=document.createElement('style');css.textContent=`
.surface{position:absolute;pointer-events:none;inset:0;width:100%;height:100%;z-index:-1}
#about,.bar,footer,.collection h2,.dialog-header{position:relative;isolation:isolate}
#about{background:transparent}
.band{flex:1;height:41px;position:relative;isolation:isolate}
.collection h2 .band{max-width:340px;margin-left:15px}
@media(max-width:760px){.band{display:none}.collection h2 .band{display:block;height:28px}}
`;document.head.append(css)
for(let el of document.querySelectorAll('.bar,.collection h2')){let d=document.createElement('div');d.className='band';el.insertBefore(d,el.querySelector('.jump'))}
const nodes=[];
for(let el of document.querySelectorAll('.cover,.band,footer,.dialog-header')){
 const p=document.createElement('canvas');p.className='surface';p.setAttribute('aria-hidden','true');el.prepend(p);nodes.push([el,p])
}
function draw(){
const dark=document.body.classList.contains('night')
for(const [el,p] of nodes){
const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)continue
const cover=el.matches('.cover'),band=el.matches('.band'),mobile=w<650
let step=cover?(mobile?4:7):band?5:6
p.width=w*2;p.height=h*2
const c=p.getContext('2d');c.scale(2,2)
const G=t=>Math.exp(-t*t)
for(let i=0;i<w+step;i+=step)for(let j=0;j<h+step;j+=step){
let x=i/w,y=j/h,v=0,color=''
if(cover){
const wave=.44+.35*Math.sin(x*8+.3)
v=(G((y-wave)/.20)*.93+G((y-wave-.21)/.36)*.29)*G((x-.435)/.185)
color='rgba(201,240,255,.8)'
v*=.08+.92*Math.min(1,Math.max(0,(x-(mobile?.49:.345))/.09))
if(x>.56&&y>.24)v*=G((x-.56)/.05)
if(x>.85&&y<.44){v=G((x-1.03)/.13)*G((y-.04)/.32);color='#e6f4ff'}
if(y>.65&&x<.18){v=G((x+.02)/.11)*G((y-.97)/.19);color='#8cbcff'}
if(mobile)v*=.85
}else if(band){
v=(.84*G((y-.5-.26*Math.sin(x*8))/.33)+.22)*Math.pow(Math.sin(Math.PI*x),.65);color=dark?'#92c4ff':'#1456d6'
}else{v=.9*G((y-.5-.39*Math.sin(x*12))/.35)*G((x-.72)/.19);color='#77b7ff'}
if(v>.065){c.fillStyle=color;c.beginPath();c.arc(i,j,Math.min(.49,v*.47)*step,0,2*Math.PI);c.fill()}
}
}
}
draw();window.addEventListener('resize',draw);document.querySelector('#tone').addEventListener('click',draw);new ResizeObserver(draw).observe(document.querySelector('.dialog-header'))
}

halftone();
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), symbol=document.querySelector('.brand svg');
function motionPolicy(){if(reduced.matches){symbol.pauseAnimations();symbol.setCurrentTime(0)}else symbol.unpauseAnimations()}
reduced.addEventListener('change',motionPolicy);motionPolicy();

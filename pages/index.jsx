import Head from 'next/head';
import { credits, devGithub, devServices, devStack, line, reviews, socials, stats } from '../data/portfolio';

const image = name => `${process.env.NEXT_PUBLIC_BASE_PATH}/images/${name}`;

function Header() {
  return <header className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-b border-line py-3">
    <a className="wordmark" href="#main" aria-label="KGreat หน้าแรก">KGreat<span>.</span></a>
    <nav aria-label="เมนูหลัก" className="flex flex-wrap items-center gap-x-5 text-sm font-semibold md:gap-x-8">
      <a href="#casting">Casting</a><a href="#reviews">Reviews</a><a href="#studio">AI Studio</a><a href="#developer">Developer</a><a href="#contact">ติดต่องาน</a>
    </nav>
  </header>;
}

function Hero() {
  return <section className="shell hero">
    <div className="hero-copy">
      <p className="label">Siripra Kingchan · Bangkok</p>
      <h1>K<i>Great</i><span>.</span></h1>
      <p className="roles">Screen talent, AI producer<br />&amp; developer</p>
      <p className="intro">เกรธค่ะ นักแสดงสมทบและครีเอเตอร์ไลฟ์สไตล์<br className="hidden lg:block" /> รับผลิตภาพและวิดีโอในชื่อ <strong>เสกสื่อ AI by KGreat</strong></p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><a className="cta" href="#casting">ดูโปรไฟล์ส่งแคส</a><a className="link" href="#studio">บรีฟงาน AI</a><a className="link" href="#developer">รับเขียนโปรแกรม &amp; ติว</a></div>
    </div>
    <figure className="portrait"><img src={image('portrait.webp')} width="850" height="1277" fetchPriority="high" alt="เกรธในเดรสสีเงินใต้แสงไฟยามค่ำ" />
      <figcaption><span>Siripra Kingchan</span><span>Portrait</span></figcaption></figure>
  </section>;
}

function Casting() {
  return <section className="shell chapter divide" id="casting">
    <div className="section-heading"><div><p className="label">นักแสดงสมทบ / เอ็กซ์ตรา</p><h2>Casting <i>book.</i></h2></div><a className="link" href={image('comp-card.jpg')}>เปิดคอมการ์ดเต็ม</a></div>
    <div className="casting-grid">
      <figure className="look"><img loading="lazy" width="492" height="632" src={image('look.webp')} alt="ภาพเต็มตัวของเกรธสำหรับแคสติ้ง" /></figure>
      <div><p>เกรธ · กรุงเทพฯ · ไทยและอังกฤษ<br /><span className="muted">อายุ 29 ปี ณ ธันวาคม 2569</span></p>
      <dl className="my-6 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-3">{stats.map(([label,value])=><div key={label} className="border-t border-line pt-2"><dt className="muted">{label}</dt><dd className="font-semibold">{value}</dd></div>)}</dl>
      <h3>ผลงานการแสดง</h3>{credits.map(([role,title,url])=><div className="row" key={title}><div><small>{role}</small><p>{title}</p></div>{url ? <a className="link" href={url} aria-label={`ดูคลิป ${title}`}>ดูคลิป</a> : <small>รอออกอากาศ</small>}</div>)}
      <details className="mt-4"><summary>ผลงานเอ็กซ์ตราเพิ่มเติม</summary><p className="mt-2">สารคดีแก๊งคอลเซ็นเตอร์ · บทนักข่าว · ภาพยนตร์อเมริกาเกี่ยวกับแก๊งคอลเซ็นเตอร์ยุค 80 · บทหมอญี่ปุ่นในภาพยนตร์อินเดีย</p></details></div>
    </div>
  </section>;
}

function Collage() {
  const caps = [
    ['tiktok', 'TikTok @kgreat_review', 915, 185],
    ['instagram', 'Instagram @kgreathoo', 480, 175],
    ['facebook', 'Facebook Siripra Kingchan', 700, 155]
  ];
  const urlOf = name => socials.find(([p]) => p.toLowerCase() === name)[3];
  return <div className="collage" aria-label="โปรไฟล์ครีเอเตอร์ของเกรธ">
    <div className="collage-faces">
      <img src={image('crop1.jpg')} width="790" height="1000" alt="เกรธยิ้มในชุดเลื่อมใต้แสงไฟยามค่ำ" />
      <img src={image('crop2.jpg')} width="689" height="1000" alt="เกรธยืนในชุดเลื่อมสีเงิน" loading="lazy" />
      <img src={image('crop3.jpg')} width="780" height="1000" alt="เกรธใส่แว่นกลมสีดำ" loading="lazy" />
      <img src={image('crop4.jpg')} width="780" height="1000" alt="เกรธใส่แว่น เอียงหน้ายิ้ม" loading="lazy" />
    </div>
    <div className="collage-profiles">
      {caps.map(([name,label,w,h])=><a key={name} href={urlOf(name)} aria-label={`เปิดโปรไฟล์ ${label}`}><img src={image(`cap-${name}.jpg`)} width={w} height={h} alt={`หน้าโปรไฟล์ ${label}`} loading="lazy" /></a>)}
    </div>
    <p className="collage-foot">แตะที่โปรไฟล์เพื่อเปิดช่อง · รับงานรีวิว LINE: Kgreattheflash</p>
  </div>;
}

function Reviews() {
  return <section className="burgundy" id="reviews"><div className="shell chapter pb-0"><Collage /></div><div className="shell chapter split">
    <div><p className="label">@kgreat_review</p><h2>Creator <i>edits.</i></h2><h3>เกรธพาม่วน ชวนคุยทุกสิ่ง</h3><p className="mt-3">หนังที่ดู ของที่ลอง และบาร์ที่แวะไป พร้อมเรื่องแมว ไอที สายมู และไลฟ์สไตล์ที่ชอบเล่าให้เพื่อนฟัง</p><p className="mt-5 text-sm">ถ่ายด้วย iPhone 17</p></div>
    <div>{reviews.map(([title,platform,url])=><a key={url} className="row" href={url}><strong>{title}</strong><small>{platform} ▷</small></a>)}</div>
  </div></section>;
}

function Studio() {
  return <section className="shell chapter split divide" id="studio"><div><p className="label">Independent AI Studio</p><h2 className="studio-name">เสกสื่อ AI<br /><i>by KGreat.</i></h2><a className="cta mt-5" href={line}>ส่งบรีฟทาง LINE</a></div>
    <div><h3>จากบรีฟหนึ่งประโยค สู่คลิปพร้อมใช้</h3><p className="mt-3">เกรธเริ่มจากสิ่งที่อยากให้คนดูจำ แล้วเขียนสคริปต์ วางภาพ สร้างภาพและวิดีโอด้วย AI พากย์เสียง และตัดต่อให้เข้ากับช่องทางของแบรนด์ค่ะ</p>
    <div className="mt-7 flex items-start gap-4 border-t border-line pt-6"><img className="w-14 shrink-0" width="56" height="84" src={image('profile.jpg')} alt="เกรธ" loading="lazy"/><div><h3>พื้นฐานสายเทค</h3><p className="my-2">อดีต Full Stack Developer ที่ PEA หัวหน้าทีมพัฒนาที่ SCG Packaging และนักวิจัย AI ทางการแพทย์ที่มหาวิทยาลัยมหิดล</p><a className="link" href="https://github.com/gdimoo">GitHub ของเกรธ</a></div></div></div></section>;
}

function Developer() {
  return <section className="shell chapter split divide" id="developer">
    <div><p className="label">Developer &amp; Tutor</p><h2>Code <i>&amp; class.</i></h2>
      <p className="mt-3">นอกจากหน้ากล้อง เกรธเป็นนักพัฒนาซอฟต์แวร์และอาจารย์สอนเขียนโปรแกรมที่ม.อุบลราชธานี มีประสบการณ์ทำระบบจริงในองค์กรขนาดใหญ่ ตอนนี้รับงานเขียนโปรแกรมและติวเตอร์ค่ะ</p>
      <p className="mt-5 text-sm muted">{devStack.join(' · ')}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"><a className="cta" href={line}>คุยงานทาง LINE</a><a className="link" href={devGithub}>GitHub ของเกรธ</a></div></div>
    <div>{devServices.map(([title,text])=><div className="row" key={title}><div><strong>{title}</strong><p className="muted">{text}</p></div></div>)}
      <div className="mt-6"><h3>ประสบการณ์</h3><p className="mt-2">Senior Full Stack &amp; Team Lead ที่ SCG Packaging (ระบบ APM และ Demand Planning) · Full Stack Developer ที่ PEA · M.Sc. Computer Science มหาวิทยาลัยมหิดล มีงานตีพิมพ์ใน IEEE Access</p></div></div>
  </section>;
}

function Contact() {
  return <footer id="contact" className="shell chapter split"><div><p className="label">Bookings &amp; collaborations</p><h2>Get in <i>touch.</i></h2><p>ส่งบท วันถ่าย หรือบรีฟรีวิวมาคุยกับเกรธได้เลยค่ะ<br/>รับบรีฟจากแบรนด์ โพสต์แล้วไม่ลบและไม่ซ่อนค่ะ</p><a className="cta mt-5" href={line}>LINE · Kgreattheflash</a></div>
    <div>{socials.map(([platform,handle,count,url])=><a className="row" href={url} key={platform}><div><strong>{platform}</strong><p className="muted">{handle}</p></div><span>{count}</span></a>)}</div></footer>;
}

export default function Portfolio() {
  return <><Head><title>KGreat · Siripra Kingchan | Casting, Creator, AI Studio &amp; Developer</title><meta name="description" content="ผลงานการแสดงและรีวิวของเกรธ Siripra Kingchan พร้อมบริการผลิตภาพและวิดีโอ เสกสื่อ AI by KGreat" /></Head>
    <a className="skip" href="#main">ข้ามไปเนื้อหา</a><Header/><main id="main"><Hero/><Casting/><Reviews/><Studio/><Developer/></main><Contact/></>;
}

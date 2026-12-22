import React from 'react';
import './style.css';

const symbols = [
  {
    number: '01',
    title: 'Алтан тууз',
    subtitle: 'Хаанд өргөх хүндэтгэл',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Golden%20Bow.png?width=1200',
    verses: [
      ['Матай 2:2', 'Саяхан мэндэлсэн иудейчүүдийн Хаан хаана байна вэ? Бид зүүнтэйд Түүний одыг хараад Түүнд мөргөхөөр ирлээ гэжээ.'],
      ['Матай 2:9', 'Тэд хааны айлдварыг сонсоод замдаа гарав. Тэгтэл тэдний зүүнтээд харсан од тэдний өмнө явсаар Хүүхдийн байсан газар хүрээд тогтов.']
    ],
    meaning: 'Алтан тууз нь бэлэг, баяр хөөр, хүндэтгэлийг санагдуулна. Дорнын мэргэд Есүст мөргөхөөр ирж, Түүнд үнэт бэлгүүд өргөсөн билээ.'
  },
  {
    number: '02',
    title: 'Мөнх ногоон гацуур',
    subtitle: 'Мөнхийн амийн найдвар',
    image: 'https://images.unsplash.com/photo-1545608444-f045a6db6133?auto=format&fit=crop&w=900&q=85',
    verses: [
      ['Иохан 3:16', 'Бурхан ертөнцийг үнэхээр хайрласан тул цорын ганц Хүүгээ өгсөн. Ингэснээр Хүүд итгэгч хэн ч мөхөхгүй, харин мөнх амьтай болох юм.']
    ],
    meaning: 'Мөнх ногоон мод нь өвөл ч ногоон хэвээр байдаг. Энэ нь Христээр дамжин өгөгдсөн мөнхийн амийн найдвар, Бурханы хувиршгүй хайрыг сануулдаг.'
  },
  {
    number: '03',
    title: 'Чимэглэл ба бэлэг',
    subtitle: 'Бурханы үнэт бэлэг',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=85',
    verses: [
      ['Ром 6:23', 'Учир нь нүглийн хөлс бол үхэл, харин Бурханы бэлэг бол бидний Эзэн Христ Есүс доторх мөнх амь мөн.']
    ],
    meaning: 'Бид Зул сарын баяраар бие биедээ бэлэг өгдөг. Харин хүн төрөлхтөнд өгсөн Бурханы хамгийн агуу бэлэг бол Есүс Христ юм.'
  },
  {
    number: '04',
    title: 'Бетлехемийн од ба гэрэл',
    subtitle: 'Харанхуйг гэрэлтүүлэх Аврагч',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gentile_da_Fabriano_-_Adorazione_dei_Magi_-_Google_Art_Project.jpg?width=1600',
    verses: [
      ['Иохан 8:12', 'Тэгээд Есүс тэдэнд дахин —Би бол ертөнцийн гэрэл мөн. Намайг дагадаг хүн харанхуй дотор явахгүй, харин амийн гэрэлтэй болно гэж айлдав.']
    ],
    meaning: 'Бетлехемийн од мэргэдийг Есүс рүү хөтөлсөн. Есүс Өөрийгөө ертөнцийн гэрэл хэмээн айлдсан бөгөөд Түүнийг дагагчид амийн гэрэлтэй болно.'
  },
  {
    number: '05',
    title: 'Малын хашаа ба тэвш',
    subtitle: 'Даруу байдлын гайхамшиг',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Little%20Nativity%20scene%20in%20a%20stable%201.jpg?width=1400',
    verses: [
      ['Лук 2:7', 'тэр ууган хүүгээ төрүүлж, Түүнийг даавуунд ороож тэжээлийн тэвшин дотор тавив. Учир нь дэн буудалд тэднийг хоноглуулах өрөө байсангүй.']
    ],
    meaning: 'Есүс ордонд бус, энгийн даруухан орчинд мэндэлсэн. Энэ нь Бурханы хайр, даруу байдал бүх хүнд хүрдгийг сануулдаг.'
  },
  {
    number: '06',
    title: 'Эммануэл',
    subtitle: 'Бурхан бидэнтэй хамт',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Gerard_van_Honthorst_-_Adoration_of_the_Shepherds_%281622%29.jpg',
    verses: [
      ['Матай 1:23', '«Харагтун, онгон бүсгүй Хүүхэдтэй болж Хүү төрүүлнэ. Тэгээд тэд Түүнийг Иммануел (орчуулбал «Бидэнтэй хамт буй Бурхан») гэж нэрлэнэ» гэсэн юм.']
    ],
    meaning: 'Эммануэл гэдэг нь “Бурхан бидэнтэй хамт” гэсэн утгатай. Есүсийн мэндэлснээр Бурхан хүн төрөлхтөнд ойртон ирсэн юм.'
  }
];

const facts = [
  {
    icon: '✦',
    title: 'Есүс гэдэг нэр',
    text: '“Тэр ард түмнээ нүглээс нь аварна” гэсэн утгатай. Есүсийн нэр Түүний ирсэн зорилгыг илэрхийлдэг.',
    verse: 'Матай 1:21'
  },
  {
    icon: '⌂',
    title: 'Бетлехем',
    text: 'Есүс Иудей нутгийн Бетлехем хотод мэндэлсэн. Энэ үйл явдал нь эш үзүүлэгчийн зөгнөлтэй холбоотой.',
    verse: 'Мика 5:2 · Матай 2:1'
  },
  {
    icon: '🎁',
    title: 'Мэргэдийн бэлгүүд',
    text: 'Дорнын мэргэд Есүст алт, хүж, миррийг өргөсөн. Эдгээр нь Хүүхдэд үзүүлсэн хүндэтгэлийн үнэт бэлгүүд байв.',
    verse: 'Матай 2:11'
  }
];

function Stars() {
  return (
    <div className="star-field" aria-hidden="true">
      {Array.from({ length: 34 }, (_, i) => (
        <i key={i} style={{
          left: `${(i * 37 + 7) % 100}%`,
          top: `${(i * 23 + 4) % 82}%`,
          animationDelay: `${(i % 7) * 0.45}s`,
          animationDuration: `${2.5 + (i % 5) * 0.7}s`
        }} />
      ))}
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a href="#home" className="brand"><span>✦</span> БЕТЛЕХЕМ <small>· ЗУЛ САР</small></a>
      <nav>
        <a href="#story">Мэндэлсэн түүх</a>
        <a href="#good-news">Сайн мэдээ</a>
        <a href="#symbols">Бэлгэдлүүд</a>
        <a href="#meaning">Баярын утга</a>
      </nav>
      <a href="#verse" className="header-link">Библийн үг <span>↗</span></a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-photo" />
      <div className="hero-shade" />
      <Stars />
      <div className="hero-content">
        <div className="eyebrow"><span /> ХАЙРЫН ХАМГИЙН АГУУ ТҮҮХ <span /></div>
        <h1>Аврагч<br /><em>мэндэллээ!</em></h1>
        <p className="hero-intro">Харанхуй ертөнцөд гэрэл ирлээ.<br />Бурхан бидэнтэй хамт байхаар ирлээ.</p>
        <div className="hero-verse">
          <span>ЛУК 2:11</span>
          “Өнөөдөр Давидын хотод та нарын төлөө Аврагч мэндэллээ. Тэр бол Эзэн Христ мөн.”
        </div>
        <a className="gold-button" href="#story">ТҮҮХИЙГ УНШИХ <span>↓</span></a>
      </div>
      <div className="hero-bottom">
        <span>HOLY NIGHT · BETHLEHEM</span>
        <span>✧</span>
        <span>ХАЙР · НАЙДВАР · АВРАЛ</span>
      </div>
      <div className="hero-star">✦</div>
    </section>
  );
}

function SectionHeading({ tag, title, subtitle, light = false }) {
  return (
    <div className={`section-heading ${light ? 'light' : ''}`}>
      <span className="section-tag">{tag}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function Story() {
  return (
    <section className="story-section section-pad" id="story">
      <div className="story-grid">
        <div className="story-image-wrap">
          <img
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Francia%2C_The_Nativity_of_Christ.jpg?width=1600"
            alt="Мариа, Иосеф хоёр Есүс Хүүхдийг тэвшинд хэвтэж байгааг харж буй нь"
          />
          <div className="image-caption"><span>01 / 05</span> БЕТЛЕХЕМД БОЛСОН ГАЙХАМШИГ</div>
          <div className="image-stamp">✦<small>HOLY<br />NIGHT</small></div>
        </div>
        <div className="story-copy">
          <span className="section-tag">МЭНДЭЛСЭН ТҮҮХ</span>
          <h2>Эгэл тэвшинд<br /><em>мэндэлсэн Хаан</em></h2>
          <p>Цезарь Августын зарлигаар хүн бүр тооллогод бүртгүүлэхээр явжээ. Иосеф Мариаг дагуулан Давидын хот болох Бетлехемд ирэв.</p>
          <p>Тэнд байх үед Мариагийн төрөх цаг болж, ууган Хүүгээ төрүүлэн даавуунд ороож тэжээлийн тэвшинд тавьжээ. Учир нь дэн буудалд тэдэнд зай байсангүй.</p>
          <div className="story-reference"><span>БИБЛИЙН УНШЛАГА</span><strong>Лук 2:1–7</strong></div>
          <a className="text-link" href="#good-news">Үйл явдлыг үргэлжлүүлэн унших <span>→</span></a>
        </div>
      </div>
    </section>
  );
}

function GoodNews() {
  return (
    <section className="good-news section-pad" id="good-news">
      <div className="good-news-top">
        <SectionHeading
          tag="ТЭНГЭРИЙН ЗАРЛАЛ"
          title="Айх хэрэггүй!"
          subtitle="Тэнгэр элчийн зарласан баярт мэдээ бүх хүн төрөлхтөнд зориулагдсан юм."
          light
        />
      </div>
      <div className="good-news-grid">
        <div className="angel-image">
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Los%20%C3%A1ngeles%20anunciando%20a%20los%20pastores%20el%20Nacimiento%20de%20Jes%C3%BAs.jpg?width=1400" alt="Тэнгэр элч хоньчдод Есүсийн мэндэлснийг зарлаж буй нь" />
          <div className="angel-image-label">ТЭНГЭРИЙН ГЭРЭЛ</div>
        </div>
        <div className="announcement">
          <div className="quote-mark">“</div>
          <blockquote>Бүү ай. Учир нь харагтун, би бүх ард түмэнд байх агуу баяр хөөрийн сайн мэдээг та нарт авчирлаа.</blockquote>
          <span className="verse-label">ЛУК 2:10</span>
          <div className="announcement-divider" />
          <p>Тэнгэр элч Аврагч мэндэлснийг хоньчдод зарлав. Дараа нь тэнгэрийн үй олон дайчид Бурханыг магтан:</p>
          <blockquote className="small-quote">“Дээр өндөрт Бурханд алдар нь, газар дээр Түүний таалал оршдог хүмүүст амар тайван нь.”</blockquote>
          <span className="verse-label">ЛУК 2:14</span>
        </div>
      </div>
      <div className="good-news-bottom">
        <span>✦</span> САЙН МЭДЭЭ БҮХ ХҮНД ЗОРИУЛАГДСАН <span>✦</span>
      </div>
    </section>
  );
}

function Symbols() {
  return (
    <section className="symbols-section section-pad" id="symbols">
      <div className="merry-celebration">
        <h2 className="merry-intro-title">“MERRY CHRISTMAS” ГЭЖ ЮУ ВЭ?</h2>
        <p className="merry-section-tag">✦　ЗУЛ САРЫН БЭЛГЭДЭЛ　✦</p>
        <div className="merry-inline">
        <div className="merry-cards">
          <article className="merry-card">
            <div className="merry-photo bell-photo">
              <img src="https://www.publicdomainpictures.net/pictures/740000/velka/christmas-bell-background-art-1760942405Nld.jpg" alt="Зул сарын хонх, гацуурын мөчир" loading="lazy" />
            </div>
            <div className="merry-card-copy">
              <h3>MERRY</h3>
              <em>(Баяр хөөртэй, сэтгэл тэнүүн)</em>
              <p>Эртний англи хэлний <i>'myrige'</i> гэх үгнээс гаралтай бөгөөд сэтгэл тэнүүн, баяр хөөр, амар амгалан байхыг илэрхийлнэ.</p>
            </div>
          </article>
          <article className="merry-card">
            <div className="merry-photo nativity-photo">
              <img src="https://img.pikbest.com/photo/20241115/christmas-nativity-scene-with-cozy-manger-and-soft-lambs_11094471.jpg%21sw800" alt="Есүс Христийн мэндэлсэн нь" loading="lazy" />
            </div>
            <div className="merry-card-copy">
              <h3>CHRISTMAS</h3>
              <em>(Христийн Мэндэлсний Баяр)</em>
              <p><i>'Christ'</i> (Христ) + <i>'Mass'</i> (мөргөл, баяр ёслол) буюу Есүс Христийн мэндэлсний тэмдэглэх баярын цуглаан.</p>
            </div>
          </article>
        </div>
        <div className="merry-meaning">
          <span>✦　НИЙТ УТГА　✦</span>
          <p>“Христ мэндэлсний баяраар танд баяр хөөр, амар амгалан дүүрэн байх болтугай!”</p>
          <div>🎄 ❤️</div>
        </div>
        </div>
      </div>
      <SectionHeading
        title="Баярын утга учрыг нээе"
        subtitle="Баярын чимэглэл бүр бидэнд Есүсийн мэндэлсэн түүх, Бурханы хайрыг сануулж болно."
        light
      />
      <div className="symbols-grid">
        {symbols.map((item) => (
          <article className="symbol-card" key={item.number}>
            <div className="symbol-image">
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="symbol-number">{item.number}</span>
            </div>
            <div className="symbol-body">
              <span className="symbol-subtitle">{item.subtitle}</span>
              <h3>{item.title}</h3>
              <p>{item.meaning}</p>
              <div className="symbol-verses">
                {item.verses.map(([ref, verse]) => (
                  <div className="symbol-verse" key={ref}>
                    <strong>{ref}</strong>
                    <p>“{verse}”</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ExtraFacts() {
  return (
    <section className="facts-section section-pad">
      <SectionHeading
        tag="МЭДЭЖ АВАХ НЭМЭЛТ ХЭСЭГ"
        title="Түүхийн цаадах утга"
        subtitle="Есүсийн мэндэлсэн үйл явдлыг илүү гүн ойлгоход туслах гурван баримт."
      />
      <div className="facts-grid">
        {facts.map((fact, i) => (
          <article className="fact-card" key={fact.title}>
            <div className="fact-top"><span>0{i + 1}</span><i>{fact.icon}</i></div>
            <h3>{fact.title}</h3>
            <p>{fact.text}</p>
            <span className="fact-verse">{fact.verse} ↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Meaning() {
  return (
    <section className="meaning-section section-pad" id="meaning">
      <div className="meaning-bg" />
      <div className="meaning-content">
        <SectionHeading
          tag="ЗУЛ САРЫН ЖИНХЭНЭ УТГА"
          title="Бидний төлөө ирсэн Хайр"
          subtitle="Зул сар бол зөвхөн чимэглэл, бэлэг, баяр хөөр биш. Энэ бол Бурхан хүн төрөлхтнийг хайрласныг санах өдөр юм."
          light
        />
        <div className="meaning-values">
          <div><span>♡</span><strong>ХАЙР</strong><small>Бурхан биднийг хайрласан.</small></div>
          <div><span>✧</span><strong>АВРАЛ</strong><small>Есүс биднийг аврахаар ирсэн.</small></div>
          <div><span>☼</span><strong>НАЙДВАР</strong><small>Христ бидэнд шинэ амийн найдвар өгдөг.</small></div>
        </div>
      </div>
    </section>
  );
}



function FinalVerse() {
  return (
    <section className="final-verse section-pad" id="verse">
      <div className="final-star">✦</div>
      <span className="section-tag">ЗУЛ САРЫН ГОЛ МЭДЭЭ</span>
      <h2>Бурхан ертөнцийг<br /><em>үнэхээр хайрласан.</em></h2>
      <p>“Бурхан ертөнцийг үнэхээр хайрласан тул цорын ганц Хүүгээ өгсөн. Ингэснээр Хүүд итгэгч хэн ч мөхөхгүй, харин мөнх амьтай болох юм.”</p>
      <strong>ИОХАН 3:16</strong>
      <div className="final-decoration">✧　✦　✧</div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="brand"><span>✦</span> БЕТЛЕХЕМ <small>· ЗУЛ САР</small></a>
      <p>“Өнөөдөр та нарын төлөө Аврагч мэндэллээ.” — Лук 2:11</p>
      <a href="#home" className="back-top">ДЭЭШ БУЦАХ ↑</a>
    </footer>
  );
}


function MusicPlayer() {
  const [playing, setPlaying] = React.useState(false);
  const [volume, setVolume] = React.useState(0.7);
  const audioRef = React.useRef(null);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch (error) {
        console.error("Хөгжим тоглуулахад алдаа гарлаа:", error);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  function changeVolume(value) {
    const next = Number(value);
    setVolume(next);
    if (audioRef.current) audioRef.current.volume = next;
  }

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src="/o-holy-night.mp3"
        loop
        preload="metadata"
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />
      <div className="music-player-info">
        <span className="music-note">♫</span>
        <div>
          <strong>O HOLY NIGHT</strong>
          <small>Mariah Carey</small>
        </div>
      </div>
      <div className="music-player-controls">
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={playing ? "Хөгжим түр зогсоох" : "Хөгжим тоглуулах"}
        >
          {playing ? "Ⅱ" : "▶"}
        </button>
        <span>♪</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => changeVolume(e.target.value)}
          aria-label="Дууны түвшин"
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <GoodNews />
        <Symbols />
        <ExtraFacts />
        <Meaning />
        <FinalVerse />
      </main>
      <Footer />\n      <MusicPlayer />
    </>
  );
}

import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

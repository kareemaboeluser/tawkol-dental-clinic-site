import React from 'react';
import logo from './assets/logo-t.png';
import sign from './assets/sign-t.png';
import icImplant from './assets/ic-implant-t.png';
import icBraces from './assets/ic-braces-t.png';
import icVeneers from './assets/ic-veneers-t.png';
import icCrown from './assets/ic-crown-t.png';
import icRoot from './assets/ic-root-t.png';
import icFilling from './assets/ic-filling-t.png';

const PHONE = '0100 057 9877';
const TEL = 'tel:+201000579877';
const MAIL = 'tawakoldental@gmail.com';

const SERVICES = [
  { ar: 'زراعة الأسنان', note: 'The best solution to replace the missing teeth', ic: icImplant, alt: 'رسم خطي لزرعة سن.' },
  { ar: 'تقويم الأسنان', note: "let's align your crowded teeth", ic: icBraces, alt: 'رسم خطي لفم بتقويم أسنان.' },
  { ar: 'الفينير وابتسامة هوليوود', note: 'Veneers will be a great solution for you', ic: icVeneers, alt: 'رسم خطي لأسنان بفينير ونجوم لامعة.' },
  { ar: 'التيجان والجسور', note: 'protect your teeth with the best zirconia and E-max Crowns', ic: icCrown, alt: 'رسم خطي لتاج وجسر أسنان.' },
  { ar: 'علاج العصب', note: 'performing RCT using the most recent technologies.', ic: icRoot, alt: 'رسم خطي لسن أثناء علاج العصب.' },
  { ar: 'الحشوات التجميلية', note: 'Discover high-quality cosmetic dental fillings', ic: icFilling, alt: 'رسم خطي لسن بحشو تجميلي.' },
];

const ADDRESS = 'عيادة 117، ميديكال بارك بريميير، خلف المستشفى الجوي التخصصي، القاهرة الجديدة';

export function App() {
  return (
    <div className="page">
      <header className="hd">
        <img className="lg" src={logo} alt="شعار عيادة توكول للأسنان." />
        <div className="rt">
          <a className="ph lat" href={TEL}>{PHONE}</a>
          <a className="book" href={TEL}>احجز</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-top">
          <div>
            <p className="eyebrow"><i aria-hidden="true" />عيادة أسنان — القاهرة الجديدة</p>
            <h1>
              <span className="l1">توكول</span>
              <span className="l2">للأسنان</span>
            </h1>
            <p className="doc">د. عبد الرحمن توكول</p>
          </div>
          <p className="tag">One More Reason to Smile</p>
        </div>

        <dl className="strip">
          <div className="s">
            <dt>الحجز</dt>
            <dd><a className="lat tel" href={TEL}>{PHONE}</a></dd>
          </div>
          <div className="s">
            <dt>المواعيد</dt>
            <dd>من السبت إلى الثلاثاء<br />من 12 ظهرًا إلى 10 مساءً</dd>
          </div>
          <div className="s">
            <dt>العنوان</dt>
            <dd>{ADDRESS}</dd>
          </div>
          <div className="s">
            <dt>ملاحظة</dt>
            <dd>الزيارة بموعد مسبق فقط.</dd>
          </div>
        </dl>
      </section>

      <section className="svc">
        <div className="head">
          <h2>الخدمات</h2>
          <span className="ln" aria-hidden="true" />
          <span className="n">06</span>
        </div>
        <ol className="grid">
          {SERVICES.map((s, i) => (
            <li className="cell" key={s.ar}>
              <img className="ic" src={s.ic} alt={s.alt} />
              <span className="ix">{String(i + 1).padStart(2, '0')}</span>
              <span className="nm">{s.ar}</span>
              <span className="en">{s.note}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="bio">
        <div className="bio-t">
          <h2>عن الطبيب</h2>
          <p>
            د. عبد الرحمن توكول متخصص في زراعة الأسنان والفينير، وحاصل على ماجستير من جامعة القاهرة
            في التركيبات الثابتة. بخبرة أكثر من عشرين سنة، هدفه إنه يقدّم لك الرعاية اللي تستحقها.
          </p>
          <img className="sig" src={sign} alt="توقيع د. عبد الرحمن توكول." />
        </div>
        <dl className="facts">
          <div className="f">
            <dt>الخبرة</dt>
            <dd>أكثر من 20 سنة</dd>
          </div>
          <div className="f">
            <dt>الشهادة</dt>
            <dd>ماجستير التركيبات الثابتة — جامعة القاهرة</dd>
          </div>
          <div className="f">
            <dt>التخصص</dt>
            <dd>زراعة الأسنان والفينير</dd>
          </div>
        </dl>
      </section>

      <section className="close">
        <div className="close-in">
          <div className="l">
            <p className="ck">للحجز والاستفسار</p>
            <a className="big lat" href={TEL}>{PHONE}</a>
            <p className="note">الزيارة بموعد مسبق فقط.</p>
          </div>
          <div className="r">
            <p className="pair">
              <span className="ck">البريد</span>
              <a className="lat" href={`mailto:${MAIL}`}>{MAIL}</a>
            </p>
            <p className="pair">
              <span className="ck">العنوان</span>
              <span>{ADDRESS}</span>
            </p>
          </div>
        </div>
      </section>

      <footer className="ft">
        <p className="fn">عيادة توكول للأسنان — د. عبد الرحمن توكول</p>
        <p>
          صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي. البيانات والخدمات والشعار والتوقيع
          من موقع العيادة.
        </p>
      </footer>
    </div>
  );
}

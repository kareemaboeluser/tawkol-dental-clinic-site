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
  { ar: 'زراعة الأسنان', en: 'Dental Implant', note: 'The best solution to replace the missing teeth', ic: icImplant, alt: 'رسم خطي لزرعة سن.' },
  { ar: 'تقويم الأسنان', en: 'Orthodontics', note: "let's align your crowded teeth", ic: icBraces, alt: 'رسم خطي لفم بتقويم أسنان.' },
  { ar: 'الفينير وابتسامة هوليوود', en: 'Veneers & Hollywood smile', note: 'Veneers will be a great solution for you', ic: icVeneers, alt: 'رسم خطي لأسنان بفينير ونجوم لامعة.' },
  { ar: 'التيجان والجسور', en: 'Crown & Bridge', note: 'protect your teeth with the best zirconia and E-max Crowns', ic: icCrown, alt: 'رسم خطي لتاج وجسر أسنان.' },
  { ar: 'علاج العصب', en: 'Root Canal Treatment', note: 'performing RCT using the most recent technologies.', ic: icRoot, alt: 'رسم خطي لسن أثناء علاج العصب.' },
  { ar: 'الحشوات التجميلية', en: 'Cosmetic Dental Fillings', note: 'Discover high-quality cosmetic dental fillings', ic: icFilling, alt: 'رسم خطي لسن بحشو تجميلي.' },
];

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
        <div className="hero-m">
          <p className="eyebrow"><i aria-hidden="true" />عيادة أسنان — القاهرة الجديدة</p>
          <h1>
            <span className="l1">توكول</span>
            <span className="l2">للأسنان</span>
          </h1>
          <p className="doc">د. عبد الرحمن توكول</p>
          <p className="tag">One More Reason to Smile</p>
        </div>

        <div className="plate">
          <div className="it">
            <p className="k">الحجز</p>
            <a className="tel lat" href={TEL}>{PHONE}</a>
          </div>
          <div className="it">
            <p className="k">المواعيد</p>
            <p className="v">من السبت إلى الثلاثاء<br />12 ظهرًا – 10 مساءً</p>
          </div>
          <div className="it">
            <p className="k">العنوان</p>
            <p className="v">عيادة 117، ميديكال بارك بريميير، خلف المستشفى الجوي التخصصي، القاهرة الجديدة</p>
          </div>
          <div className="it">
            <p className="k">ملاحظة</p>
            <p className="v">الزيارة بموعد مسبق فقط.</p>
          </div>
        </div>
      </section>

      <section className="svc">
        <div className="head">
          <h2>الخدمات</h2>
          <span className="ln" aria-hidden="true" />
          <span className="n">06</span>
        </div>
        <ol className="grid">
          {SERVICES.map((s, i) => (
            <li className="cell" key={s.en}>
              <img className="ic" src={s.ic} alt={s.alt} />
              <span className="ix">{String(i + 1).padStart(2, '0')}</span>
              <span className="nm">{s.ar}</span>
              <span className="en">{s.note}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="bio">
        <div>
          <h2>عن الطبيب</h2>
          <p>
            د. عبد الرحمن توكول متخصص في زراعة الأسنان والفينير، وحاصل على ماجستير من جامعة القاهرة
            في التركيبات الثابتة. بخبرة أكثر من عشرين سنة، هدفه إنه يقدّم لك الرعاية اللي تستحقها.
          </p>
          <img className="sig" src={sign} alt="توقيع د. عبد الرحمن توكول." />
        </div>
        <dl className="facts">
          <div className="f">
            <dt className="fk">الخبرة</dt>
            <dd className="fv">أكثر من 20 سنة</dd>
          </div>
          <div className="f">
            <dt className="fk">الشهادة</dt>
            <dd className="fv">ماجستير التركيبات الثابتة — جامعة القاهرة</dd>
          </div>
          <div className="f">
            <dt className="fk">التخصص</dt>
            <dd className="fv">زراعة الأسنان والفينير</dd>
          </div>
        </dl>
      </section>

      <section className="ct">
        <div className="box">
          <div className="c">
            <p className="ck">العنوان</p>
            <p className="cv">عيادة 117، ميديكال بارك بريميير،<br />خلف المستشفى الجوي التخصصي،<br />القاهرة الجديدة</p>
          </div>
          <div className="c">
            <p className="ck">الهاتف</p>
            <p className="cv"><a className="lat" href={TEL}>{PHONE}</a></p>
            <p className="ck" style={{ marginTop: '12px' }}>البريد</p>
            <p className="cv small"><a className="lat" href={`mailto:${MAIL}`}>{MAIL}</a></p>
          </div>
          <div className="c">
            <p className="ck">المواعيد</p>
            <p className="cv">من السبت إلى الثلاثاء<br />12 ظهرًا – 10 مساءً</p>
            <p className="note">بموعد مسبق فقط.</p>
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

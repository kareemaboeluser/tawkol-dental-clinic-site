import React from 'react';
import logo from './assets/logo-t.png';
import sign from './assets/sign-t.png';

const PHONE = '0100 057 9877';
const TEL = 'tel:+201000579877';
const WA = 'https://wa.me/201000579877';

const SERVICES = [
  { ar: 'زراعة الأسنان', ds: 'بدائل دائمة وطبيعية المظهر للأسنان، مثبتة مباشرة في الفك لقوة ووظيفة وجمال يدوم مدى الحياة.' },
  { ar: 'تبييض الأسنان', ds: 'تبييض احترافي يزيل سنوات من الاصفرار في جلسة واحدة، ليمنحك ابتسامة مشرقة ولامعة.' },
  { ar: 'قشرة البورسلين', ds: 'قشور سيراميك رقيقة ومخصصة تحول شكل وحجم ولون أسنانك لابتسامة تليق بنجوم هوليوود.' },
  { ar: 'تجميل الأسنان', ds: 'تصميم ابتسامة شاملة يجمع بين الفن والخبرة السريرية لصياغة نتائج جمالية مثالية مصممة خصيصاً لك.' },
  { ar: 'خلع الأسنان', ds: 'خلع لطيف مع تقليل الألم إلى أدنى حد، يُجرى بتقنية دقيقة ومعايير رعاية لاحقة عالية لشفاء سريع ومريح.' },
  { ar: 'الفحص الدوري', ds: 'فحوصات وقائية شاملة مع أشعة سينية رقمية وخطط علاجية مخصصة للحفاظ على صحة ابتسامتك مدى الحياة.' },
];

const WHY = [
  { k: 'تكنولوجيا متقدمة', v: 'أحدث أجهزة التصوير الرقمي والعلاج تضمن رعاية خالية من الألم ودقيقة وفعّالة.' },
  { k: 'بيئة خالية من القلق', v: 'بيئة عيادة هادئة وفاخرة مصممة لتخفيف القلق وجعل كل زيارة تجربة ممتعة حقاً.' },
  { k: 'سياسة الانتظار الصفري', v: 'وقتك ثمين. تبدأ المواعيد في الوقت المحدد — في كل مرة، دون استثناء.' },
];

export function App() {
  return (
    <div className="page">
      <header className="hd">
        <img className="lg" src={logo} alt="شعار عيادة توكول للأسنان." />
        <div className="rt">
          <a className="ph lat" href={TEL}>{PHONE}</a>
          <a className="book" href={WA}>احجز</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-top">
          <div>
            <p className="eyebrow"><i aria-hidden="true" />عيادة أسنان — القاهرة</p>
            <h1>
              <span className="l1">توكول</span>
              <span className="l2">دنتال</span>
            </h1>
            <p className="doc">د. عبد الرحمن توكول</p>
          </div>
          <p className="tag">دقة. وعناية.</p>
        </div>

        <dl className="strip">
          <div className="s">
            <dt>الحجز</dt>
            <dd><a className="lat tel" href={TEL}>{PHONE}</a></dd>
          </div>
          <div className="s">
            <dt>الفرع الرئيسي</dt>
            <dd>مفتوح يومياً ما عدا الجمعة<br />من 8 ص إلى 1 ص</dd>
          </div>
          <div className="s">
            <dt>الفرع الثاني</dt>
            <dd>مفتوح الأحد والخميس فقط<br />من 8 ص إلى 1 ص</dd>
          </div>
          <div className="s">
            <dt>واتساب</dt>
            <dd>راسلنا على واتساب لجدولة زيارتك.</dd>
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
              <span className="ix">{String(i + 1).padStart(2, '0')}</span>
              <span className="nm">{s.ar}</span>
              <span className="ds">{s.ds}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="bio">
        <div className="bio-t">
          <h2>عن الطبيب</h2>
          <p>
            بقيادة د. عبدالرحمن توكول، متخصص تُحدد دقته وفنه معيار رعاية الأسنان في مصر. كل إجراء في
            توكول يُنفَّذ بدقة عالمية، باستخدام أرقى المواد المتاحة.
          </p>
          <img className="sig" src={sign} alt="توقيع د. عبد الرحمن توكول." />
        </div>
        <dl className="facts">
          {WHY.map((w) => (
            <div className="f" key={w.k}>
              <dt>{w.k}</dt>
              <dd>{w.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="close">
        <div className="close-in">
          <div className="l">
            <p className="ck">للحجز والاستفسار</p>
            <a className="big lat" href={TEL}>{PHONE}</a>
            <p className="note">أو راسلنا على واتساب وسنرد في دقائق.</p>
          </div>
          <div className="r">
            <p className="pair">
              <span className="ck">واتساب</span>
              <a href={WA} rel="noopener">محادثة الحجز</a>
            </p>
            <p className="pair">
              <span className="ck">الفروع</span>
              <span>الفرع الرئيسي، والفرع الثاني — القاهرة</span>
            </p>
            <p className="pair">
              <span className="ck">المواعيد</span>
              <span>الرئيسي يومياً ما عدا الجمعة · الثاني الأحد والخميس · 8 ص – 1 ص</span>
            </p>
          </div>
        </div>
      </section>

      <footer className="ft">
        <p className="fn">عيادة توكول دنتال — د. عبد الرحمن توكول</p>
        <p>
          صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي. البيانات والخدمات من موقع العيادة
          الحالي tawakoldentalclinic.com، والشعار والتوقيع من ملفات العيادة.
        </p>
      </footer>
    </div>
  );
}

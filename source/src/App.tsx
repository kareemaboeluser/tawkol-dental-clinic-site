import React, { useEffect, useRef } from 'react';
import { FileCard } from '@instinct/files';
import roomPhoto from './photos/room.png';
import toolsPhoto from './photos/tools.png';

const WA = '201000579877';
const TEL = '+201000579877';
const TEL_DISPLAY = '01000579877';
const EMAIL = 'tawakoldental@gmail.com';
const MAPS = 'https://maps.google.com/?q=' + encodeURIComponent('Medical Park Premier, North Teseen, New Cairo 1');

const wa = (message: string) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;

const SERVICES = [
    { n: '٠١', title: 'زراعة الأسنان', note: 'تعويض الأسنان المفقودة بزرعة مثبتة في العظم.' },
    { n: '٠٢', title: 'تقويم الأسنان', note: 'ترتيب الأسنان المزدحمة أو المتباعدة.' },
    { n: '٠٣', title: 'فينير وابتسامة هوليوود', note: 'تغيير شكل ولون وترتيب الأسنان بواجهات خزفية.' },
    { n: '٠٤', title: 'تيجان وجسور', note: 'زيركونيا وإيماكس لتغطية وتعويض الأسنان.' },
    { n: '٠٥', title: 'علاج الجذور', note: 'حشو العصب لإنقاذ الضرس بدل خلعه.' },
    { n: '٠٦', title: 'حشو تجميلي', note: 'حشو بلون الأسنان للضروس والأسنان الأمامية.' },
];

const SPECS = [
    { label: 'التخصص', value: 'زراعة وتجميل الأسنان' },
    { label: 'المكان', value: 'كلينيك ١١٧، ميديكال بارك بريمير، التجمع الخامس' },
    { label: 'المواعيد', value: 'السبت – الثلاثاء · ١٢ ظهرًا – ١٠ مساءً' },
    { label: 'الحجز', value: 'بميعاد مسبق · واتساب أو تليفون' },
    { label: 'التليفون', value: TEL_DISPLAY },
    { label: 'الإيميل', value: EMAIL },
];

function WaIcon() {
    return (
        <svg className="tw-wa" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
                d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.86 9.86 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm0 17.96h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.15 8.15 0 0 1-1.25-4.34c0-4.52 3.68-8.2 8.2-8.2a8.2 8.2 0 0 1 8.19 8.21c0 4.52-3.67 8.17-8.19 8.17Zm4.5-6.13c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.65.8-.8.97-.14.16-.29.19-.54.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.7c-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.7 2.6 4.12 3.64.58.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.15.2-.56.2-1.05.14-1.15-.06-.1-.23-.16-.48-.29Z"
                fill="currentColor"
            />
        </svg>
    );
}

function useReveal() {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
        if (!items.length) return;
        root.classList.add('tw-reveal-ready');
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        (entry.target as HTMLElement).classList.add('is-in');
                        io.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
        );
        items.forEach((item) => io.observe(item));
        return () => io.disconnect();
    }, []);
    return ref;
}

function ScanObject() {
    const tiltRef = useRef<HTMLDivElement>(null);

    const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
        const el = tiltRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty('--tw-tilt-x', `${(-py * 8).toFixed(2)}deg`);
        el.style.setProperty('--tw-tilt-y', `${(px * 12).toFixed(2)}deg`);
    };
    const onLeave = () => {
        const el = tiltRef.current;
        if (!el) return;
        el.style.setProperty('--tw-tilt-x', '0deg');
        el.style.setProperty('--tw-tilt-y', '0deg');
    };

    const rings = [0, 1, 2, 3, 4, 5, 6, 7];

    return (
        <div className="tw-scan" onPointerMove={onMove} onPointerLeave={onLeave}>
            <div className="tw-scan__stage" ref={tiltRef}>
                <div className="tw-scan__spin">
                    {rings.map((ring) => (
                        <span
                            className="tw-ring"
                            key={ring}
                            style={{ transform: `translateZ(${(ring - 3.5) * 22}px) scale(${1 - ring * 0.045})` }}
                        />
                    ))}
                </div>
            </div>
            <p className="tw-scan__note">شكل هندسي — مش صورة من العيادة.</p>
        </div>
    );
}

export function App() {
    const pageRef = useReveal();

    useEffect(() => {
        const meta = document.createElement('meta');
        meta.name = 'robots';
        meta.content = 'noindex, nofollow';
        document.head.appendChild(meta);
        return () => {
            meta.remove();
        };
    }, []);

    return (
        <FileCard>
            <div className="tw-page" ref={pageRef} dir="rtl" lang="ar">
                <header className="tw-top">
                    <a className="tw-brand" href="#top">
                        <span className="tw-brand__mark" aria-hidden="true">TW</span>
                        <span className="tw-brand__text">
                            <span className="tw-brand__name">Tawakol Dental Clinic</span>
                            <span className="tw-brand__sub">د. عبد الرحمن توكول · التجمع الخامس</span>
                        </span>
                    </a>
                    <nav className="tw-nav" aria-label="أقسام الصفحة">
                        <a href="#services">الخدمات</a>
                        <a href="#hours">المواعيد</a>
                        <a href="#doctor">الطبيب</a>
                        <a href="#place">العنوان</a>
                    </nav>
                    <a className="tw-topcta" href={wa('السلام عليكم، أرجو حجز ميعاد في Tawakol Dental Clinic.')} target="_blank" rel="noopener noreferrer">
                        <WaIcon />
                        واتساب
                    </a>
                </header>

                <section className="tw-hero" id="top">
                    <div className="tw-hero__copy">
                        <p className="tw-eyebrow">
                            <span className="tw-eyebrow__line" aria-hidden="true" />
                            زراعة وتجميل أسنان · التجمع الخامس
                        </p>
                        <h1>
                            دقّة في كل
                            <span>ملّي.</span>
                        </h1>
                        <p className="tw-lede">
                            عيادة د. عبد الرحمن توكول في ميديكال بارك بريمير: زراعة، تقويم، فينير، وتيجان
                            زيركونيا — بمواعيد مسبقة من السبت للثلاثاء.
                        </p>
                        <div className="tw-hero__actions">
                            <a className="tw-btn tw-btn--solid" href={wa('السلام عليكم، أرجو حجز ميعاد في Tawakol Dental Clinic.')} target="_blank" rel="noopener noreferrer">
                                <WaIcon />
                                احجز على واتساب
                            </a>
                            <a className="tw-btn tw-btn--ghost" href={`tel:${TEL}`}>
                                <span dir="ltr">{TEL_DISPLAY}</span>
                            </a>
                        </div>
                        <p className="tw-hero__fine">الصفحة دي عرض تصميم، والحجز بيتفتح في واتساب. مفيش بيانات بتتخزن هنا.</p>
                    </div>
                    <ScanObject />
                </section>

                <section className="tw-specs" aria-label="بيانات العيادة">
                    <div className="tw-specs__head">
                        <span className="tw-kicker">بيانات العيادة</span>
                    </div>
                    <dl className="tw-specs__list">
                        {SPECS.map((spec) => (
                            <div className="tw-spec" key={spec.label}>
                                <dt>{spec.label}</dt>
                                <dd>{spec.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="tw-band" aria-label="صور توضيحية">
                    <div className="tw-band__grid">
                        <figure className="tw-band__fig tw-band__fig--wide">
                            <img src={roomPhoto} alt="صورة توضيحية لغرفة علاج في عيادة أسنان حديثة" loading="lazy" />
                        </figure>
                        <figure className="tw-band__fig tw-band__fig--tall">
                            <img src={toolsPhoto} alt="صورة توضيحية لأدوات فحص الأسنان على سطح" loading="lazy" />
                        </figure>
                    </div>
                    <p className="tw-band__note">
                        الصورتين توضيحيتين لنوع المكان والأدوات — مش صور من عيادة توكول. العيادة مفيش عندها صور
                        منشورة على موقعها.
                    </p>
                </section>

                <section className="tw-sec" id="services">
                    <div className="tw-sec__head" data-reveal>
                        <span className="tw-kicker">الخدمات</span>
                        <h2>ست خدمات، كل واحدة باسمها.</h2>
                        <p>القائمة زي ما هي منشورة على موقع العيادة.</p>
                    </div>
                    <div className="tw-list">
                        {SERVICES.map((service) => (
                            <article className="tw-item" key={service.n} data-reveal>
                                <span className="tw-item__n">{service.n}</span>
                                <div className="tw-item__body">
                                    <h3>{service.title}</h3>
                                    <p>{service.note}</p>
                                </div>
                                <a
                                    className="tw-item__cta"
                                    href={wa(`السلام عليكم، عندي سؤال عن: ${service.title}.`)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    اسأل
                                </a>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="tw-hours" id="hours">
                    <div className="tw-hours__copy" data-reveal>
                        <span className="tw-kicker">المواعيد</span>
                        <h2>السبت للثلاثاء</h2>
                        <p className="tw-hours__big" dir="rtl">
                            ١٢ ظهرًا — ١٠ مساءً
                        </p>
                        <p className="tw-hours__note">
                            العيادة بتستقبل بميعاد مسبق. الأيام اللي برّه الفترة دي مش منشورة على الموقع.
                        </p>
                    </div>
                    <div className="tw-hours__cta" data-reveal>
                        <a className="tw-btn tw-btn--solid" href={wa('السلام عليكم، أرجو حجز ميعاد في Tawakol Dental Clinic.')} target="_blank" rel="noopener noreferrer">
                            <WaIcon />
                            احجز ميعاد
                        </a>
                    </div>
                </section>

                <section className="tw-sec" id="doctor">
                    <div className="tw-doctor" data-reveal>
                        <span className="tw-kicker">الطبيب</span>
                        <h2>د. عبد الرحمن توكول</h2>
                        <p className="tw-doctor__role">زراعة الأسنان والفينير — ماجستير الاستعاضة الثابتة، جامعة القاهرة.</p>
                        <p className="tw-doctor__body">
                            الموقع بيذكر خبرة أكثر من عشرين سنة في زراعة وتجميل الأسنان. الأرقام والمسميات دي
                            من كلام العيادة عن نفسها على موقعها، مش تقييم مننا.
                        </p>
                        <p className="tw-doctor__fine">مفيش صورة للطبيب ولا للمؤهلات بشكل مستند على الصفحة دي.</p>
                    </div>
                </section>

                <section className="tw-place" id="place">
                    <div className="tw-place__copy">
                        <span className="tw-kicker tw-kicker--light">العنوان</span>
                        <address>
                            كلينيك ١١٧، ميديكال بارك بريمير
                            <br />
                            خلف المستشفى الجوي التخصصي، شمال التسعين، التجمع الخامس
                        </address>
                        <p className="tw-place__phone" dir="ltr">{TEL_DISPLAY}</p>
                        <div className="tw-place__actions">
                            <a className="tw-btn tw-btn--solid" href={wa('السلام عليكم، أرجو حجز ميعاد في Tawakol Dental Clinic.')} target="_blank" rel="noopener noreferrer">
                                <WaIcon />
                                واتساب
                            </a>
                            <a className="tw-btn tw-btn--ghost tw-btn--onDark" href={MAPS} target="_blank" rel="noopener noreferrer">
                                افتح على الخريطة
                            </a>
                        </div>
                    </div>
                    <div className="tw-place__aside">
                        <p className="tw-place__kicker">قبل الحجز</p>
                        <ul>
                            <li>الحجز بميعاد مسبق، مفيش استقبال بدون ميعاد.</li>
                            <li>الأسعار مش منشورة على الموقع — اسأل على واتساب.</li>
                            <li>المواعيد المنشورة على الموقع من السبت للثلاثاء بس.</li>
                        </ul>
                    </div>
                </section>

                <footer className="tw-foot">
                    <p>نموذج تصميم غير رسمي — مش الصفحة الرسمية للعيادة. البيانات من موقع العيادة، والصور توضيحية مولّدة.</p>
                </footer>
            </div>
        </FileCard>
    );
}

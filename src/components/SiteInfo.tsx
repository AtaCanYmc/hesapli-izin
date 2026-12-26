import { REPO_URL } from '../lib/site';

const RULES = [
  {
    term: 'Tatil penceresi',
    detail:
      'Her resmî tatilin çevresindeki en fazla 17 günlük aralıklar taranır. Çalışma günüyle başlayan ya da biten aralıklar elenir.',
  },
  {
    term: 'İzin maliyeti',
    detail:
      'Aralıktaki her çalışma günü 1, her arefe yarım gün sayılır. Hafta sonları ve resmî tatiller bütçenizden düşmez.',
  },
  {
    term: 'Verimlilik',
    detail:
      'Toplam tatil günü, harcanan izin gününe bölünür. 1,5 gün izinle 9 gün tatil 6x verimlilik demektir.',
  },
  {
    term: 'Kalan bütçe',
    detail:
      'Plana eklediğiniz tatilin günleri kilitlenir. Öneriler, kalan izninize göre yeniden hesaplanır.',
  },
];

const QUESTIONS = [
  {
    question: 'Verilerim bir sunucuya gönderiliyor mu?',
    answer:
      'Hayır. Hesaplama tarayıcınızda yapılır; bütçeniz, planınız ve özel tatilleriniz yalnızca bu cihazdaki yerel depolamada durur. Paylaş düğmelerini kullanırsanız plan metni seçtiğiniz uygulamaya aktarılır.',
  },
  {
    question: 'Dinî bayram tarihleri kesin mi?',
    answer:
      '2026-2050 tarihleri uygulamanın içindeki sabit bir tablodan gelir. İleri yıllar için izin almadan önce Diyanet takviminden ve resmî duyurulardan kontrol edin.',
  },
  {
    question: '10 günlük blok, İş Kanunu şartını karşılar mı?',
    answer:
      'Tek başına kanıt değildir. Uygulama bloktaki takvim günlerini sayar; 4857 sayılı Kanun’un 56. maddesi ise izne rastlayan hafta tatili ve resmî tatilleri izin süresinden saymaz. Kesin durum için İK biriminize danışın.',
  },
  {
    question: 'Cumartesi çalışıyorum, kullanabilir miyim?',
    answer:
      'Hesaplama cumartesi ve pazarı tatil kabul eder. Altı günlük çalışma haftası henüz desteklenmiyor. Şirketiniz cuma iznini iki gün sayıyorsa “Cuma izni 2 gün sayılır” kuralını açabilirsiniz.',
  },
];

const FOOTER_LINKS = [
  { label: 'Kaynak kod', href: REPO_URL },
  { label: 'Belgeler', href: `${REPO_URL}/blob/main/README_TR.md` },
  { label: 'Yol haritası', href: `${REPO_URL}/blob/main/ROADMAP.md` },
  { label: 'Hata bildir', href: `${REPO_URL}/issues/new/choose` },
  { label: 'MIT Lisansı', href: `${REPO_URL}/blob/main/LICENSE` },
];

export function HowItWorks() {
  return (
    <div className="mt-16 grid gap-14 border-t border-line pt-12 sm:mt-24 sm:pt-16 lg:grid-cols-12 lg:gap-8">
      <section aria-labelledby="hesap" className="lg:col-span-5">
        <h2 id="hesap" className="type-wide text-2xl font-bold">
          Hesap nasıl yapılıyor?
        </h2>
        <dl className="mt-6 space-y-5">
          {RULES.map((rule) => (
            <div key={rule.term}>
              <dt className="font-semibold">{rule.term}</dt>
              <dd className="mt-1 max-w-prose leading-relaxed text-muted">
                {rule.detail}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="sorular" className="lg:col-span-6 lg:col-start-7">
        <h2 id="sorular" className="type-wide text-2xl font-bold">
          İzin almadan önce
        </h2>
        <div className="mt-4 divide-y divide-line">
          {QUESTIONS.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="text-lg font-normal leading-none text-muted group-open:rotate-45 motion-safe:transition-transform"
                >
                  +
                </span>
              </summary>
              <p className="max-w-prose pb-5 leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[84rem] flex-col gap-4 px-4 py-8 text-sm text-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>Hesaplı İzin bir planlama aracıdır, hukuki danışmanlık değildir.</p>
        <nav aria-label="Proje bağlantıları">
          <ul className="flex flex-wrap gap-x-5">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-block py-2 underline-offset-4 hover:text-ink hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

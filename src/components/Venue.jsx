export default function Venue() {
  return (
    <section className="invite">
      <div className="wrap venue-card">
        <p className="section-eyebrow reveal">أين نلتقي</p>
        <h2 className="section-title reveal">مكان الحفل</h2>

        <div className="venue-photo-card reveal">
          <div className="venue-photo-wrap">
            <img
              className="venue-photo"
              src="/images/venue.jpg"
              alt="واجهة قاعة Elysée Palace ليلاً، بإضاءة ذهبية ومدخل مزين بالسجاد الأحمر"
              loading="lazy"
              width="335"
              height="597"
            />
            <div className="venue-photo-overlay" aria-hidden="true" />
            <div className="venue-photo-caption">
              <p className="venue-name">Elysée Palace</p>
              <p className="venue-addr">طريق سوسة – المنستير، تونس</p>
            </div>
          </div>
        </div>

        <div className="map-btn-wrap reveal">
          <a
            className="btn-gold"
            href="https://maps.app.goo.gl/EvKFVe1GMQKMxnQo6"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="فتح الموقع على خرائط غوغل"
          >
            فتح الموقع على الخريطة
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

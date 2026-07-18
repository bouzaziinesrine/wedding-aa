export default function Invitation() {
  return (
    <section className="invite" id="invitation">
      <div className="wrap">
        <img className="basmala-img reveal" src="/images/basmala.png" alt="بِسْمِ ٱللّٰهِ ٱلرَّحْمٰنِ ٱلرَّحِيمِ" />

        <div className="invite-card reveal">
          <p className="invite-text invite-open">
            بعد اهدائكم عاطر التحية و أزكى السلام تتشرف عائلتي
          </p>

          <div className="families-grid">
            <div className="family-col">
              <div className="parent-pair">
                <p className="parent-name">السيد فتحي بوزازي</p>
                <p className="parent-name">وحرمه ألفة الزردي</p>
              </div>
            </div>
            <div className="family-amp arabic-script">و</div>
            <div className="family-col">
              <div className="parent-pair">
                <p className="parent-name">السيد عبد الفتاح بوقمرة</p>
                <p className="parent-name">وحرمه إيمان الوسلاتي</p>
              </div>
            </div>
          </div>

          <p className="invite-text invite-mid">
            بدعوتكم لحضور حفل زفاف ابنيهما
          </p>

          <div className="couple-names-grid">
            <span className="couple-name2 name-one">محمد أمين</span>
            <span className="couple-amp">&amp;</span>
            <span className="couple-name2 name-two">أسيل</span>
          </div>
          <div className="couple-divider" aria-hidden="true" />

          <p className="invite-text invite-close">
            عقد القرآن وحفل الزفاف يوم <span className="highlight">السبت 8 أوت 2026</span>
            على الساعة الثامنة مساءً <br /> بقاعة
            <span className="highlight"> Elysée Palace </span> طريق سوسة، المنستير
          </p>

          <img className="card-flower" src="/images/flower-card.png" alt="" />
        </div>
      </div>
    </section>
  )
}

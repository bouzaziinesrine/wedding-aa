export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-frame" aria-hidden="true" />
      <img className="hero-flower tl" src="/images/flower-tl.png" alt="" aria-hidden="true" />
      <img className="hero-flower tr" src="/images/flower-tr.png" alt="" aria-hidden="true" />
      <img className="hero-flower bl" src="/images/flower-bl.png" alt="" aria-hidden="true" />
      <img className="hero-flower br" src="/images/flower-br.png" alt="" aria-hidden="true" />
      <img className="hero-logo" src="/images/logo.png" alt="شعار محمد أمين وأسيل" />
      <a href="#invitation" className="scroll-arrow" aria-label="Scroll down">
        <svg viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 6l7 7 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5 14l7 7 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </section>
  )
}

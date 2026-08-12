"use client"

import Image from "next/image"
import { ArrowUpRight, ChevronDown, Instagram, Mail } from "lucide-react"
import { useEffect, useState, type CSSProperties } from "react"

const dogLogo = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Benson%20hund-QdL0XquXE6b7wrVAVMgAkrNnrx98L0.png"
const wordmark = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Benson%20-%20Artboard%2033-qoKxdHQDmJErq6vmVk2widHK9S305w.png"

const services = [
  ["01", "Ernährungsberatung", "Gute Ernährung muss nicht kompliziert sein. Sie muss zum Hund passen. Wir schauen uns die aktuelle Fütterung deines Hundes genau an und entwickeln daraus eine individuelle und alltagstaugliche Ernährung. Dabei geht es nicht darum, einer bestimmten Fütterungsphilosophie zu folgen, sondern eine Lösung zu finden, die zu deinem Hund und zu eurem Alltag passt.", ["Welches Futter passt zu meinem Hund?", "Wie erkenne ich eine ausgewogene Ernährung?", "Was tun bei Unverträglichkeiten?", "Wie kann ich die Verdauung unterstützen?", "Welche Nährstoffe braucht mein Hund?", "Wie stelle ich das Futter sinnvoll um?"]],
  ["02", "Heilpraktik", "Manchmal braucht es mehr als einen Blick auf den Futternapf. In der ganzheitlichen Heilpraktik betrachten wir Beschwerden im Zusammenhang mit dem gesamten Organismus.", ["Ganzheitlich statt symptomatisch", "Mögliche Zusammenhänge erkennen", "So viel wie nötig", "So individuell wie möglich"]],
  ["03", "Darm & Verdauung", "Der Darm spielt eine zentrale Rolle für das Wohlbefinden deines Hundes. Gemeinsam betrachten wir Ernährung, Verdauung und mögliche Einflussfaktoren.", ["Wiederkehrender Durchfall", "Wechselnde Kotkonsistenz", "Blähungen und Grasfressen", "Schwierigkeiten mit Futtermitteln"]],
  ["04", "Haut & Fell", "Juckreiz, Pfotenlecken oder stumpfes Fell können viele verschiedene Ursachen haben. Wir betrachten Ernährung, Verdauung, Umwelt und Alltag.", ["Mögliche Ursachen erkennen", "Ernährung ganzheitlich betrachten", "Umwelt und Alltag einbeziehen", "Deinen Hund nachhaltig begleiten"]],
]

const process = [
  ["01", "Kennenlernen", "Du erzählst uns von deinem Hund, euren aktuellen Herausforderungen und davon, was du dir von der Beratung wünschst."],
  ["02", "Genau hinschauen", "Wir betrachten Vorgeschichte, Ernährung, Alltag und bestehende Befunde und bringen die einzelnen Informationen zusammen."],
  ["03", "Individuell planen", "Du erhältst konkrete Empfehlungen, die zu deinem Hund passen und sich in euren Alltag integrieren lassen."],
  ["04", "Gemeinsam weitergehen", "Gesundheit verändert sich. Deshalb schauen wir bei Bedarf gemeinsam, wie dein Hund auf die Veränderungen reagiert und was angepasst werden sollte."],
]

const calendarDays = [["MI", "14", "MAI"], ["DO", "15", "MAI"], ["FR", "16", "MAI"], ["MO", "19", "MAI"]]
const calendarTimes = ["09:00", "11:30", "14:00", "16:30", "18:00", "19:30"]

const faqs = [
  ["Muss mein Hund krank sein, damit ich zu Benson kommen kann?", "Nein. Eine Ernährungsberatung kann auch präventiv sinnvoll sein – zum Beispiel bei Welpen, erwachsenen gesunden Hunden oder Senioren."],
  ["Muss ich meinen Hund barfen?", "Nein. Wir arbeiten nicht nach einer bestimmten Fütterungsphilosophie. Entscheidend ist, was zu deinem Hund und zu eurem Alltag passt."],
  ["Kann ich vorhandene Befunde mitbringen?", "Ja. Vorhandene tierärztliche Befunde, Laborergebnisse und Informationen zu bisherigen Behandlungen können für die ganzheitliche Betrachtung hilfreich sein."],
  ["Ersetzt die Heilpraktik den Tierarzt?", "Nein. Die tierheilpraktische Begleitung ersetzt keine notwendige tierärztliche Diagnostik oder Behandlung. Bei akuten, schweren oder unklaren Beschwerden gehört dein Hund in tierärztliche Hände."],
  ["Kann die Beratung auch online stattfinden?", "Ja, Ernährungsberatungen sind auch online möglich."],
]

export default function Home() {
  const [introVisible, setIntroVisible] = useState(true)
  const [storyReady, setStoryReady] = useState(false)
  const [zenText, setZenText] = useState("")
  const [cursorVisible, setCursorVisible] = useState(false)
  const [selectedDay, setSelectedDay] = useState(0)
  const [selectedTime, setSelectedTime] = useState("11:30")
  const [calendarConfirmed, setCalendarConfirmed] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [heroPointer, setHeroPointer] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0)
    }
    updateProgress()
    window.addEventListener("scroll", updateProgress, { passive: true })
    return () => window.removeEventListener("scroll", updateProgress)
  }, [])

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)")
    if (!finePointer.matches) return
    const moveCursor = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`)
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`)
      setHeroPointer({ x: (event.clientX / window.innerWidth - 0.5) * 2, y: (event.clientY / window.innerHeight - 0.5) * 2 })
      setCursorVisible(true)
    }
    const leave = () => setCursorVisible(false)
    window.addEventListener("pointermove", moveCursor)
    document.documentElement.addEventListener("mouseleave", leave)
    return () => { window.removeEventListener("pointermove", moveCursor); document.documentElement.removeEventListener("mouseleave", leave) }
  }, [])

  useEffect(() => {
    document.body.classList.toggle("intro-active", introVisible)
    return () => document.body.classList.remove("intro-active")
  }, [introVisible])

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setIntroVisible(false), 2550)
    const finishTimer = window.setTimeout(() => setStoryReady(true), 3450)
    return () => { window.clearTimeout(revealTimer); window.clearTimeout(finishTimer) }
  }, [])

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("main > section:not(.editorial-hero), .hero-topbar"))
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealItems.forEach((item) => item.classList.add("is-visible"))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: "0px 0px -8%" })
    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (introVisible) return
    const message = "GÖNN DEINEM HUND DAS ZEN."
    let index = 0
    const timer = window.setTimeout(() => {
      const typing = window.setInterval(() => {
        index += 1
        setZenText(message.slice(0, index))
        if (index >= message.length) window.clearInterval(typing)
      }, 92)
    }, 700)
    return () => window.clearTimeout(timer)
  }, [introVisible])

  const finishIntro = () => setIntroVisible(false)

  return (
    <main className={`min-h-screen bg-background text-foreground ${cursorVisible ? "cursor-active" : ""}`}>
      <div className="cursor-dot" aria-hidden="true" />
      <div className={`brand-intro ${introVisible ? "" : "reveal"}`} aria-label="Benson Intro"><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Benson%20-%20Artboard%2032-KzZeINjGpJblhUSq0qFOZzg3OPsX65.png" alt="Benson." width={800} height={208} /><button type="button" onClick={finishIntro}>Überspringen</button></div>
      <header className={`hero-topbar fuel-nav ${storyReady ? "story-ready" : ""}`}><a href="#top" className="wordmark" aria-label="Benson Startseite"><span className="nav-index">00</span><Image src={wordmark} alt="Benson." width={800} height={208} className="wordmark-image" priority /></a><nav aria-label="Hauptnavigation"><a href="#leistungen"><span>01</span>Leistungen</a><a href="#ansatz"><span>02</span>Ansatz</a><a href="#ablauf"><span>03</span>Ablauf</a><a href="#kontakt"><span>04</span>Kontakt</a></nav><a href="#kontakt" className="hero-booking">Erstgespräch <ArrowUpRight className="size-4" /></a></header>
      <section id="top" className={`editorial-hero fuel-hero ${storyReady ? "story-ready" : "story-playing"}`} onPointerLeave={() => setHeroPointer({ x: 0, y: 0 })} style={{ "--hero-x": `${heroPointer.x * 10}px`, "--hero-y": `${heroPointer.y * 10}px` } as CSSProperties}><div className="fuel-hero-orbit" aria-hidden="true"><span>+</span><span>+</span></div><div className="hero-copy fuel-hero-copy"><p className="hero-kicker">Benson · 2025 / Hundegesundheit</p><h1 className="hero-title fuel-title"><span>FUEL</span><span>X</span></h1><p className="hero-description">Individuelle Ernährung und natürliche Heilpraktik für Hunde — persönlich, klar und alltagstauglich.</p><a href="#kontakt" className="hero-cta">Beratung anfragen <ArrowUpRight className="size-5" /></a></div><div className={`hero-portrait fuel-portrait ${introVisible ? "" : "arrived"}`}><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ezgif.com-speed-uZLapLxvycWDG9H2yfjdX02re5Ij4v.gif" alt="Animierter Benson Hund in einer dynamischen Yoga-Pose vor einem roten Kreis" width={600} height={748} className="hero-dog yoga-flow" priority unoptimized /><div className="portrait-vignette" aria-hidden="true" /><p className="hero-zen-type"><span>{zenText}</span><span aria-hidden="true">|</span></p><aside className="profile-float"><span className="profile-label">Meet Benson</span><Image src={dogLogo} alt="Benson Hund Logo" width={180} height={140} /><strong>Finde sein Zen.</strong><small>Ernährung · Heilpraktik</small><ArrowUpRight className="size-4" /></aside></div><div className="fuel-wordmark" aria-hidden="true">BENSON<br /><i>ZEN</i></div><div className="hero-meta"><span>DE / 01</span><span>Scroll to explore ↓</span></div></section>
      <section className="intro-section"><div className="section-label">01 / VERSTEHEN</div><div><h2 className="section-title">Gesundheit beginnt<br /><em>mit Verstehen.</em></h2><div className="copy-columns"><p>Jeder Hund ist anders. Sein Körper, seine Ernährung, sein Alltag – und das, was er braucht, um sich wirklich wohlzufühlen.</p><p>Bei Benson betrachten wir Hundegesundheit deshalb nicht in Einzelteilen. Ernährung, Verdauung, Verhalten, Bewegung und körperliches Wohlbefinden hängen zusammen.</p><p>Mit individueller Ernährungsberatung und ganzheitlicher Heilpraktik gehen wir gemeinsam der Frage nach: Was braucht dein Hund wirklich?</p></div><a href="#kontakt" className="text-link">Beratung anfragen <ArrowUpRight className="size-4" /></a></div></section>
      <section className="pose-gallery" aria-label="Benson Yoga-Posen"><div className="pose-gallery-heading"><p className="section-label">02 / IM GLEICHGEWICHT</p><h2>Jede Haltung<br /><em>erzählt etwas.</em></h2></div><div className="pose-grid"><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pose_4-AaTSzW7oM05LOWaB1pUWdjIL4A0nQ7.png" alt="Benson Hund in einer seitlichen Streckung" width={2048} height={2048} /><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pose_1-TI2ZHFzhtcLnxN8ptIqGrAiSR4Xmp7.png" alt="Benson Hund in einer aufrechten Yoga-Pose" width={2048} height={2048} /><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pose_6-rm9LbOO6PQSByS9tR4ox1sHdbQJCum.png" alt="Benson Hund in einer ruhenden Yoga-Pose" width={2048} height={2048} /><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pose_5-hJBPb9o28ru8Eo3yxdXeKnv9c762wN.png" alt="Benson Hund in einer liegenden Yoga-Pose" width={2048} height={2048} /><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pose_3-3nIRwWWkhIOAr4r1mj4Nz2zDqDpwk7.png" alt="Benson Hund in einer tiefen Dehnung" width={2048} height={2048} /></div></section>
      <div className="marquee-strip" aria-hidden="true"><div>ZEN · BALANCE · VERSTEHEN · ZEN · BALANCE · VERSTEHEN ·</div></div>
      <section className="pull-quote"><p>Dein Hund ist mehr als<br /><em>seine Symptome.</em></p></section>
      <section className="booking-section"><div><p className="section-label">03 / DIREKTBUCHUNG</p><h2 className="section-title">Termin<br /><em>sichern.</em></h2><p className="booking-intro">Kostenfreies Erstgespräch · 30 Minuten</p></div><div className="booking-card"><div className="calendar-header"><div><span className="calendar-eyebrow">ERSTGESPRÄCH</span><h3>Wähle deinen Termin</h3></div><span className="calendar-duration">30 MIN</span></div><div className="calendar-section"><p className="calendar-label">Tag auswählen</p><div className="calendar-days">{calendarDays.map(([weekday, number, month], index) => <button type="button" key={number} className={`calendar-day ${selectedDay === index ? "selected" : ""}`} onClick={() => { setSelectedDay(index); setCalendarConfirmed(false) }}><span>{weekday}</span><strong>{number}</strong><small>{month}</small></button>)}</div></div><div className="calendar-section"><p className="calendar-label">Uhrzeit auswählen</p><div className="calendar-times">{calendarTimes.map((time) => <button type="button" key={time} className={`calendar-time ${selectedTime === time ? "selected" : ""}`} onClick={() => { setSelectedTime(time); setCalendarConfirmed(false) }}>{time}</button>)}</div></div><button type="button" className="calendar-submit" onClick={() => setCalendarConfirmed(true)}>{calendarConfirmed ? `Termin ${calendarDays[selectedDay][1]}. ${calendarDays[selectedDay][2]} um ${selectedTime} vorgemerkt` : "Termin anfragen"}<ArrowUpRight className="size-5" /></button><p className="booking-note">Du erhältst anschließend eine persönliche Bestätigung per E-Mail.</p></div></section>
      <section id="ansatz" className="statement-section"><div className="statement-art"><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pose_2-txBBrfSiCGuPleslcXJEz5zA27MqLi.png" alt="Benson Hund in einer weiten Yoga-Streckung vor einem roten Kreis" width={2048} height={2048} /></div><div className="statement-content"><p className="section-label">04 / UNSER ANSATZ</p><h2 className="statement-title">Ganzheitlich statt<br /><span>nur symptomatisch.</span></h2><p className="statement-copy">Wenn etwas aus dem Gleichgewicht gerät, zeigt sich das nicht immer dort, wo die Ursache liegt. Verdauungsprobleme, Haut und Fell, wiederkehrende Beschwerden, Unverträglichkeiten oder Veränderungen im Verhalten können unterschiedliche Auslöser haben.<br /><br />Deshalb schauen wir bei Benson genauer hin.<br /><br />Wir betrachten deinen Hund als Ganzes: seine Vorgeschichte, Ernährung, Lebensweise, aktuelle Beschwerden und individuellen Bedürfnisse.<br /><br />Nicht nach Schema F.<br />Sondern passend zu deinem Hund.</p></div></section>
      <section id="leistungen" className="services-section"><div className="section-heading"><p className="section-label">05 / LEISTUNGEN</p><h2 className="section-title">Was Benson für<br /><em>deinen Hund</em> tun kann</h2></div><div className="services-grid">{services.map(([number, title, text, items]) => <article className="service-card" key={number}><span className="service-number">{number}</span><h3>{title}</h3><p>{text}</p><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
      <section className="listen-section"><div className="listen-mark">B.</div><div><p className="section-label">06 / ZUHÖREN</p><h2 className="section-title">Nicht jeder Hund<br /><em>braucht das Gleiche.</em></h2><p className="listen-copy">Und genau deshalb beginnt eine gute Beratung für uns nicht mit einer fertigen Lösung. Sie beginnt mit Zuhören.</p><ul className="question-list"><li>Was frisst dein Hund?</li><li>Wie lebt er?</li><li>Was hat sich verändert?</li><li>Welche Beschwerden gibt es?</li><li>Was wurde bereits ausprobiert?</li></ul><p className="listen-end">Aus diesen einzelnen Informationen entsteht ein Gesamtbild.<br />Denn dein Hund ist mehr als seine Symptome.</p></div></section>
      <section id="ablauf" className="process-section"><p className="section-label">07 / ABLAUF</p><h2 className="section-title">So läuft es <em>ab.</em></h2><div className="process-grid">{process.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="audience-section"><p className="section-label">08 / ZIELGRUPPE</p><div className="audience-content"><h2 className="statement-title">Für wen ist<br /><span>Benson?</span></h2><div className="audience-body"><p>Für junge Hunde. Für alte Hunde. Für gesunde Hunde, deren Menschen Ernährung von Anfang an richtig angehen möchten.</p><p>Und für Hunde, bei denen ihre Menschen das Gefühl haben: „Irgendetwas stimmt einfach nicht.“</p><p className="audience-emphasis">Du musst nicht bereits wissen, wo die Ursache liegt.</p><p>Genau dafür schauen wir gemeinsam hin.</p></div><div className="audience-points"><span>Ernährung verstehen</span><span>Beschwerden einordnen</span><span>Gesundheit begleiten</span></div></div></section>
      <section className="team-section"><div className="team-heading"><p className="section-label">09 / DAS SIND WIR</p><h2 className="section-title">Menschen, die<br /><em>hinschauen.</em></h2><p className="team-intro">Wir verbinden fundiertes Wissen mit Ruhe, Neugier und einem echten Blick für das, was deinen Hund besonders macht.</p></div><div className="team-grid"><article className="therapist-card"><Image src="/images/anna-benson.png" alt="Anna Benson, Ernährungsberaterin für Hunde" width={900} height={1200} className="therapist-photo" /><div className="therapist-meta"><p className="therapist-role">Ernährungsberatung</p><h3>Anna Benson</h3><p>Anna begleitet dich bei allen Fragen rund um Fütterung, Nährstoffversorgung und Verdauung. Klar, undogmatisch und mit Empfehlungen, die sich in euren Alltag integrieren lassen.</p></div></article><article className="therapist-card therapist-card-offset"><Image src="/images/marie-benson.png" alt="Marie Benson, Heilpraktikerin für Hunde" width={900} height={1200} className="therapist-photo" /><div className="therapist-meta"><p className="therapist-role">Ganzheitliche Heilpraktik</p><h3>Marie Benson</h3><p>Marie schaut auf die Zusammenhänge hinter den Beschwerden. Mit Ruhe, Erfahrung und einem ganzheitlichen Blick entwickelt sie Wege, die zu deinem Hund passen.</p></div></article></div></section>
      <section className="position-section"><p className="section-label">10 / HALTUNG</p><h2 className="statement-title">Gesundheit ist kein<br /><span>Standardprogramm.</span></h2><p className="statement-copy">Im Internet findet man unzählige Meinungen darüber, was Hunde fressen dürfen, welche Zusätze sie brauchen und welche Methode angeblich die einzig richtige ist.<br /><br />Wir möchten es einfacher machen.<br /><br />Fundiert statt dogmatisch.<br />Individuell statt pauschal.<br />Verständlich statt kompliziert.<br /><br />Damit du Entscheidungen für deinen Hund nicht aufgrund des nächsten Trends triffst, sondern weil du verstehst, warum sie für ihn sinnvoll sind.</p><div className="principles"><span>Fundiert</span><span>Individuell</span><span>Verständlich</span></div></section>
      <section className="philosophy-section"><div className="philosophy-logo"><div className="hero-circle" /><Image src={dogLogo} alt="Benson Hund Logo" width={900} height={700} /></div><div><p className="section-label">11 / PHILOSOPHIE</p><h2 className="section-title">Finde sein<br /><em>Zen.</em></h2><p className="philosophy-copy">Für uns bedeutet Hundegesundheit nicht, jedem Trend hinterherzulaufen oder bei jedem kleinen Problem sofort zehn Dinge zu verändern.<br /><br />Es geht um Balance.<br /><br />Eine Ernährung, die passt.<br />Ein Körper, der bestmöglich unterstützt wird.<br />Ein Alltag, der dem Hund guttut.<br />Und Menschen, die ihren Hund verstehen.<br /><br />Benson hilft euch dabei, genau diese Balance zu finden.</p></div></section>
      <section className="faq-section"><p className="section-label">12 / FAQ</p><h2 className="section-title">Häufige <em>Fragen.</em></h2><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown className="size-5" /></summary><p>{answer}</p></details>)}</div></section>
      <section id="kontakt" className="closing-section"><p className="section-label">13 / DER ERSTE SCHRITT</p><h2 className="closing-title">Dein Hund.<br />Seine Gesundheit.<br /><em>Sein Weg.</em></h2><p>Du möchtest die Ernährung deines Hundes optimieren, bestehende Beschwerden ganzheitlich betrachten oder einfach wissen, was du langfristig für seine Gesundheit tun kannst?<br /><br />Dann lernen wir euch kennen.</p><a href="mailto:hallo@benson.de" className="hero-cta">Erstgespräch anfragen <ArrowUpRight className="size-5" /></a></section>
      <footer className="site-footer fuel-footer"><div className="footer-topline"><span>© Benson 2025</span><span>Ernährung & Heilpraktik für Hunde</span><span>{String(scrollProgress).padStart(2, "0")} / 100</span></div><div className="footer-progress" aria-label={`Seitenfortschritt ${scrollProgress}%`}><span style={{ width: `${scrollProgress}%` }} /></div><div className="footer-main"><Image src={wordmark} alt="Benson." width={800} height={208} className="wordmark-image" /><p><em>Finde sein Zen.</em><br />Ein ruhigerer Weg zur Hundegesundheit.</p><div><a href="mailto:hallo@benson.de"><Mail className="size-4" /> hallo@benson.de</a><a href="https://instagram.com" aria-label="Instagram"><Instagram className="size-5" /></a></div></div></footer>
    </main>
  )
}

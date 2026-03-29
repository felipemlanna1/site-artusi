import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Phone, WhatsappLogo, MapPin, Clock, Star, List, X,
  ArrowRight, Wine, ForkKnife, CaretDown, CaretLeft,
  CaretRight, InstagramLogo, FacebookLogo, CalendarBlank,
  Knife, CookingPot, Fish, Leaf, IceCream
} from '@phosphor-icons/react'
import './App.css'

const PHONE = 'tel:+554830374444'
const WHATSAPP = 'https://wa.me/554830372228?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva%20no%20Artusi.'

function useOnView() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return [ref, inView]
}

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

/* ==================== NAVBAR ==================== */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  const links = [
    { label: 'Início', href: '#inicio' },
    { label: 'Menu', href: '#menu' },
    { label: 'Chef', href: '#chef' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Reservas', href: '#reservas' },
  ]

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#inicio" className="nav__logo">
          <img src="./images/logo.png" alt="Artusi Ristorante" />
        </a>
        <div className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="nav__reserve">
            Reservar Mesa
          </a>
        </div>
        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={26} weight="duotone" /> : <List size={26} weight="duotone" />}
        </button>
      </div>
    </nav>
  )
}

/* ==================== HERO ==================== */
function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg">
        <img src="./images/artusi-1.jpg" alt="Artusi Ristorante" />
        <div className="hero__overlay" />
      </div>
      <div className="container hero__content">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.span variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>
            Florianópolis, SC
          </motion.span>
          <motion.h1 variants={fadeUp} className="hero__title">
            Cozinha Italiana<br /><span className="gold">Contemporânea</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="hero__sub">
            Uma experiência gastronômica única, pelo Chef Alysson Müller,
            no coração de Florianópolis.
          </motion.p>
          <motion.div variants={fadeUp} className="hero__actions">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
              <CalendarBlank size={20} weight="duotone" /> Reservar Mesa
            </a>
            <a href="#menu" className="btn btn--ghost">
              Ver Cardápio <ArrowRight size={18} weight="duotone" />
            </a>
          </motion.div>
        </motion.div>
      </div>
      <div className="hero__scroll">
        <CaretDown size={22} weight="duotone" />
      </div>
    </section>
  )
}

/* ==================== INTRO ==================== */
function Intro() {
  const [ref, inView] = useOnView()
  return (
    <section className="intro section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="intro__grid">
          <div className="intro__img">
            <motion.img variants={fadeUp} src="./images/artusi-4.jpg" alt="Interior Artusi" />
          </div>
          <div className="intro__text">
            <motion.span variants={fadeUp} className="section-label">A Nossa História</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">
              Tradição Italiana,<br /><span className="gold">Alma Catarinense</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="intro__desc">
              Localizado na R. Bocaiúva, um dos endereços mais nobres do Centro de Florianópolis,
              o Artusi Ristorante combina o melhor da culinária italiana com o toque autoral
              do Chef Alysson Müller.
            </motion.p>
            <motion.p variants={fadeUp} className="intro__desc">
              Cada prato é uma viagem pelo interior da Itália, com ingredientes selecionados
              e técnicas aprimoradas ao longo de décadas de dedicação à gastronomia.
            </motion.p>
            <motion.div variants={fadeUp} className="intro__details">
              <div className="intro__detail">
                <Star size={20} weight="fill" style={{ color: 'var(--gold)' }} />
                <span>4.7 no Google — 500+ avaliações</span>
              </div>
              <div className="intro__detail">
                <Wine size={20} weight="duotone" style={{ color: 'var(--gold)' }} />
                <span>Carta de vinhos selecionada</span>
              </div>
              <div className="intro__detail">
                <ForkKnife size={20} weight="duotone" style={{ color: 'var(--gold)' }} />
                <span>Massas frescas artesanais</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== MENU HIGHLIGHTS ==================== */
const menuCategories = [
  {
    icon: Knife, name: 'Antipasti',
    dishes: [
      { name: 'Tartare di Manzo alla Siciliana', desc: 'Tartare de filé mignon ao estilo siciliano' },
      { name: 'Burrata Fresca', desc: 'Burrata cremosa, tomates marinados, pesto e pães da casa' },
      { name: 'Ostriche con Gorgonzola e Pera', desc: 'Ostras gratinadas com gorgonzola e pera' },
    ]
  },
  {
    icon: CookingPot, name: 'Pasta',
    dishes: [
      { name: 'Pappardelle il Ragú di Anatra', desc: 'Massa fresca com ragú de pato e Grana Padano' },
      { name: 'Gnocchi di Mandioquinha', desc: 'Gnocchi de mandioquinha, fonduta de parmesão e filé' },
      { name: 'Tagliolini Nero ai Frutti di Mare', desc: 'Massa negra com polvo, camarão, lula e ostra' },
    ]
  },
  {
    icon: Fish, name: 'Secondi',
    dishes: [
      { name: 'Stinco di Vitello e Risotto Bianco', desc: 'Ossobuco com risoto de parmesão — favorito do Chef' },
      { name: 'Risotto alla Pescatore', desc: 'Risoto de frutos do mar com açafrão espanhol' },
      { name: 'Filetto di Manzo', desc: 'Filé mignon com vegetais confitados e grelhados' },
    ]
  },
  {
    icon: IceCream, name: 'Dolci',
    dishes: [
      { name: 'Cioccolato Fondente', desc: 'Fondant de chocolate belga com gelato de creme' },
      { name: 'Semifreddo di Dulce de Leche', desc: 'Com ganache de Amarula' },
      { name: 'Gelato al Pistacchio Siciliano', desc: 'Gelato artesanal de pistache da Sicília' },
    ]
  },
]

function MenuHighlights() {
  const [ref, inView] = useOnView()
  const [active, setActive] = useState(0)

  return (
    <section id="menu" className="menu section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="menu__header">
          <motion.span variants={fadeUp} className="section-label">Cardápio</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">
            Sabores da<br /><span className="gold">Itália Autêntica</span>
          </motion.h2>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} className="menu__tabs">
          {menuCategories.map((c, i) => (
            <button key={i} className={`menu__tab ${i === active ? 'menu__tab--active' : ''}`} onClick={() => setActive(i)}>
              <c.icon size={20} weight="duotone" /> {c.name}
            </button>
          ))}
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="menu__dishes">
            {menuCategories[active].dishes.map((d, i) => (
              <div key={i} className="menu__dish">
                <div className="menu__dish-line" />
                <h3>{d.name}</h3>
                <p>{d.desc}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
            <WhatsappLogo size={20} weight="duotone" /> Reservar e Experimentar
          </a>
        </div>
      </div>
    </section>
  )
}

/* ==================== CHEF ==================== */
function Chef() {
  const [ref, inView] = useOnView()
  return (
    <section id="chef" className="chef section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="chef__grid">
          <div className="chef__text">
            <motion.span variants={fadeUp} className="section-label">O Chef</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">
              Alysson<br /><span className="gold">Müller</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="chef__bio">
              Filho de donos de restaurante, Alysson desenvolveu sua paixão pela gastronomia
              desde jovem e se tornou um dos grandes chefs de Santa Catarina.
            </motion.p>
            <motion.p variants={fadeUp} className="chef__bio">
              Professor de gastronomia e presença em programas de TV como "Em Busca do Sabor"
              e "Toque de Sabor" na TVCOM SC. Pesquisador incansável, percorre o interior da
              Itália em busca das tradições culinárias mais genuínas.
            </motion.p>
            <motion.p variants={fadeUp} className="chef__bio">
              Também comanda o Rosso, em Santo Antônio de Lisboa, reconhecido como referência
              no preparo de polvo em Santa Catarina.
            </motion.p>
          </div>
          <motion.div variants={fadeUp} className="chef__img">
            <img src="./images/artusi-3.jpg" alt="Chef Alysson Müller" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== GALLERY ==================== */
function Gallery() {
  const [ref, inView] = useOnView()
  const images = [
    { src: './images/artusi-1.jpg', alt: 'Artusi Ristorante' },
    { src: './images/artusi-2.jpg', alt: 'Prato Artusi' },
    { src: './images/artusi-3.jpg', alt: 'Chef Alysson' },
    { src: './images/artusi-4.jpg', alt: 'Ambiente' },
    { src: './images/artusi-5.jpg', alt: 'Experiência' },
  ]

  return (
    <section id="galeria" className="gallery section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="gallery__header">
          <motion.span variants={fadeUp} className="section-label">Galeria</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">
            Momentos <span className="gold">Artusi</span>
          </motion.h2>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="gallery__grid">
          {images.map((img, i) => (
            <motion.div key={i} variants={fadeUp} className={`gallery__item gallery__item--${i + 1}`}>
              <img src={img.src} alt={img.alt} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== EXPERIENCE ==================== */
const experiences = [
  { icon: Wine, title: 'Carta de Vinhos', desc: 'Seleção especial de rótulos italianos, franceses e nacionais para harmonizar com cada prato.' },
  { icon: ForkKnife, title: 'Massas Artesanais', desc: 'Preparadas diariamente na casa, com farinha importada e ovos caipiras selecionados.' },
  { icon: Leaf, title: 'Ingredientes Premium', desc: 'Do açafrão espanhol ao pistache siciliano, cada ingrediente é escolhido a dedo.' },
  { icon: CookingPot, title: 'Cozinha ao Vivo', desc: 'Acompanhe a arte da preparação dos pratos pelo nosso salão com vista para a cozinha.' },
]

function Experience() {
  const [ref, inView] = useOnView()
  return (
    <section className="experience section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="experience__header">
          <motion.span variants={fadeUp} className="section-label">A Experiência</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">
            Cada Detalhe<br /><span className="gold">Importa</span>
          </motion.h2>
        </motion.div>
        <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="experience__grid">
          {experiences.map((e, i) => (
            <motion.div key={i} variants={fadeUp} className="exp-card">
              <div className="exp-card__icon"><e.icon size={28} weight="duotone" /></div>
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== TESTIMONIALS ==================== */
const reviews = [
  { text: 'Provavelmente o melhor restaurante fine dining de Florianópolis. O ossobuco com risoto é impecável — desfaz na boca.', author: 'Marcos R.', stars: 5 },
  { text: 'Gnocchi de mandioquinha é uma obra de arte. Ambiente acolhedor, atendimento impecável. Voltaremos com certeza!', author: 'Fernanda L.', stars: 5 },
  { text: 'A tagliolini negra com frutos do mar superou todas as expectativas. Chef Alysson é um gênio. Experiência inesquecível.', author: 'Carlos S.', stars: 5 },
]

function Testimonials() {
  const [ref, inView] = useOnView()
  const [cur, setCur] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCur(c => (c + 1) % reviews.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="reviews section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="reviews__inner">
          <motion.span variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>Avaliações</motion.span>
          <motion.h2 variants={fadeUp} className="section-title" style={{ textAlign: 'center' }}>
            O Que Dizem<br /><span className="gold">Nossos Convidados</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="reviews__card">
            <div className="reviews__stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} weight="fill" />)}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={cur} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                <p className="reviews__text">"{reviews[cur].text}"</p>
                <span className="reviews__author">{reviews[cur].author}</span>
              </motion.div>
            </AnimatePresence>
            <div className="reviews__dots">
              {reviews.map((_, i) => (
                <button key={i} className={`reviews__dot ${i === cur ? 'active' : ''}`} onClick={() => setCur(i)} aria-label={`Avaliação ${i+1}`} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== RESERVATION CTA ==================== */
function ReservationCTA() {
  const [ref, inView] = useOnView()
  return (
    <section id="reservas" className="reserve section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="reserve__content">
          <motion.span variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>Reservas</motion.span>
          <motion.h2 variants={fadeUp} className="section-title" style={{ textAlign: 'center' }}>
            Reserve Sua<br /><span className="gold">Mesa Agora</span>
          </motion.h2>
          <motion.p variants={fadeUp} style={{ textAlign: 'center', color: 'var(--text-body-light)', maxWidth: '500px', margin: '0 auto 40px' }}>
            Para garantir a melhor experiência, recomendamos reservar com antecedência.
            Ligue ou envie uma mensagem pelo WhatsApp.
          </motion.p>
          <motion.div variants={fadeUp} className="reserve__buttons">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--lg">
              <WhatsappLogo size={22} weight="duotone" /> WhatsApp (48) 3037-2228
            </a>
            <a href={PHONE} className="btn btn--ghost btn--lg">
              <Phone size={22} weight="duotone" /> (48) 3067-4444
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== HOURS & LOCATION ==================== */
function Location() {
  const [ref, inView] = useOnView()
  return (
    <section className="location section-padding">
      <div className="container">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="location__grid">
          <div className="location__info">
            <motion.span variants={fadeUp} className="section-label">Visite-nos</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">
              Localização e<br /><span className="gold">Funcionamento</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="location__items">
              <div className="location__item">
                <MapPin size={22} weight="duotone" style={{ color: 'var(--gold)' }} />
                <div>
                  <strong>Endereço</strong>
                  <span>R. Bocaiúva, 2090 — Centro<br/>Florianópolis, SC — 88015-530</span>
                </div>
              </div>
              <div className="location__item">
                <Clock size={22} weight="duotone" style={{ color: 'var(--gold)' }} />
                <div>
                  <strong>Horário</strong>
                  <span>Seg a Sex: 12h–15h / 19h–22h<br/>Sáb e Dom: 12h–16h / 19h–22h</span>
                </div>
              </div>
              <div className="location__item">
                <Phone size={22} weight="duotone" style={{ color: 'var(--gold)' }} />
                <div>
                  <strong>Reservas</strong>
                  <a href={PHONE}>(48) 3067-4444</a> / <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">(48) 3037-2228</a>
                </div>
              </div>
            </motion.div>
          </div>
          <motion.div variants={fadeUp} className="location__map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3535.9!2d-48.5502!3d-27.5945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sArtusi+Ristorante!5e0!3m2!1spt-BR!2sbr!4v1"
              width="100%" height="100%"
              style={{ border: 0, minHeight: '380px' }}
              allowFullScreen loading="lazy"
              title="Localização Artusi Ristorante"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ==================== FOOTER ==================== */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="./images/logo.png" alt="Artusi" className="footer__logo" />
          <p>Cozinha italiana contemporânea<br/>pelo Chef Alysson Müller.</p>
        </div>
        <div className="footer__col">
          <h4>Navegação</h4>
          <a href="#menu">Cardápio</a>
          <a href="#chef">O Chef</a>
          <a href="#galeria">Galeria</a>
          <a href="#reservas">Reservas</a>
        </div>
        <div className="footer__col">
          <h4>Contato</h4>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"><WhatsappLogo size={14} weight="duotone" /> WhatsApp</a>
          <a href={PHONE}><Phone size={14} weight="duotone" /> (48) 3067-4444</a>
          <a href="https://instagram.com/artusiristorante" target="_blank" rel="noopener noreferrer"><InstagramLogo size={14} weight="duotone" /> @artusiristorante</a>
          <a href="https://facebook.com/ArtusiRistorante" target="_blank" rel="noopener noreferrer"><FacebookLogo size={14} weight="duotone" /> Facebook</a>
        </div>
        <div className="footer__bottom">
          <p>&copy; 2026 Artusi Ristorante. Todos os direitos reservados.</p>
          <p>R. Bocaiúva, 2090 — Centro, Florianópolis/SC</p>
        </div>
      </div>
    </footer>
  )
}

/* ==================== FLOATING ==================== */
function FloatingBtn() {
  return (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="floating-wa" aria-label="WhatsApp">
      <WhatsappLogo size={30} weight="fill" />
    </a>
  )
}

/* ==================== APP ==================== */
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <section><Intro /></section>
      <section><MenuHighlights /></section>
      <section><Chef /></section>
      <section><Gallery /></section>
      <section><Experience /></section>
      <section><Testimonials /></section>
      <section><ReservationCTA /></section>
      <section><Location /></section>
      <Footer />
      <FloatingBtn />
    </>
  )
}

export default App

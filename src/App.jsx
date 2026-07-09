import React from 'react'
import {
  brand,
  demoModel,
  examples,
  faqs,
  features,
  icons,
  navLinks,
  painCards,
  solutionItems,
  steps,
  trustCards,
  whatsappMessage,
  whatsappNumber,
} from './content.js'

const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

function Button({ children, href = whatsappHref, variant = 'primary', className = '' }) {
  const Icon = variant === 'secondary' ? icons.ExternalLink : icons.MessageCircle

  return (
    <a
      className={`btn btn-${variant} ${className}`}
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
    >
      <Icon size={18} aria-hidden="true" />
      <span>{children}</span>
    </a>
  )
}

function SectionHeading({ eyebrow, title, text, align = 'center' }) {
  return (
    <div className={`section-heading ${align === 'left' ? 'section-heading-left' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function Header() {
  return (
    <header className="site-header">
      <a href="#inicio" className="brand-link" aria-label="Ir para o início">
        <span className="brand-mark">24</span>
        <span>{brand.name}</span>
      </a>

      <nav aria-label="Menu principal">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <Button className="header-cta">Chamar no WhatsApp</Button>
    </header>
  )
}

function HeroMockup() {
  return (
    <div className="hero-visual" aria-label="Mockup de site profissional em notebook e celular">
      <div className="browser-card">
        <div className="browser-top">
          <span />
          <span />
          <span />
        </div>
        <div className="mock-site">
          <div className="mock-hero">
            <div>
              <p>Clínica Aurora</p>
              <h3>Cuidados estéticos com atendimento próximo</h3>
              <div className="mock-button">Agendar avaliação</div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=560&q=72"
              alt="Profissional realizando atendimento em clínica estética"
              width="560"
              height="360"
              decoding="async"
            />
          </div>
          <div className="mock-grid">
            <span>Tratamentos faciais</span>
            <span>Limpeza de pele</span>
            <span>Horários e localização</span>
          </div>
        </div>
      </div>

      <div className="phone-card">
        <div className="phone-speaker" />
        <img
          src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=420&q=72"
          alt="Ambiente de salão de beleza usado em modelo de página para celular"
          width="420"
          height="520"
          decoding="async"
        />
        <h3>Studio Bela</h3>
        <p>Cortes, escova e coloração</p>
        <span>Chamar agora</span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero section-shell">
      <div className="hero-copy">
        <p className="pill">Para pequenos negócios, autônomos e serviços locais</p>
        <h1>Seu negócio online em até 24h</h1>
        <p className="hero-subtitle">
          Criamos uma página profissional para sua empresa mostrar serviços, fotos, localização e contato em um link
          claro. Você vê a prévia pronta antes de pagar.
        </p>
        <div className="hero-actions">
          <Button>Ver minha prévia no WhatsApp</Button>
          <Button href="#exemplos" variant="secondary">
            Ver exemplos
          </Button>
        </div>
        <p className="cta-note">Sem pagamento antecipado. Primeiro você vê como pode ficar.</p>
        <div className="hero-proof" aria-label="Diferenciais">
          <span>Página profissional</span>
          <span>Prévia em até 24h</span>
          <span>Pague só se quiser publicar</span>
        </div>
      </div>
      <HeroMockup />
    </section>
  )
}

function Problem() {
  return (
    <section className="section section-muted">
      <div className="section-shell">
        <SectionHeading
          eyebrow="O problema"
          title="Seu cliente precisa confiar antes de chamar"
          text="Quando a pessoa chega pelo anúncio, indicação ou Instagram, ela quer entender rápido se seu negócio é confiável. Uma página profissional organiza isso em poucos segundos."
        />
        <div className="pain-grid">
          {painCards.map((pain) => (
            <article className="pain-card" key={pain}>
              <icons.Wrench size={22} aria-hidden="true" />
              <h3>{pain}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Solution() {
  return (
    <section className="section">
      <div className="section-shell solution-layout">
        <SectionHeading
          align="left"
          eyebrow="A solução"
          title="Uma página simples, bonita e pronta para gerar mais contatos"
          text="Organizamos as informações que o cliente procura antes de chamar: quem você atende, o que oferece, onde fica, fotos, diferenciais e o botão de contato."
        />
        <div className="solution-list">
          {solutionItems.map((item) => (
            <div key={item} className="solution-item">
              <icons.CheckCircle2 size={20} aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section id="como-funciona" className="section section-deep">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Como funciona"
          title="Você chama, enviamos uma prévia e só depois decide"
          text="O processo foi pensado para quem não quer perder tempo com termos técnicos, reuniões longas ou pagamento antes de ver resultado."
        />
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card" key={step.title}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <p className="process-note">Sem pagar antes de ver. Sem complicação.</p>
      </div>
    </section>
  )
}

function Examples() {
  return (
    <section id="exemplos" className="section">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Exemplos"
          title="Modelos para diferentes tipos de negócio"
          text="Exemplos fictícios, mas com aparência realista para mostrar como sua página pode se adaptar ao seu segmento."
        />
        <div className="example-grid">
          {examples.map((example) => (
            <article className="example-card" key={example.name}>
              <img
                src={example.image}
                alt={`Modelo de página para ${example.niche}`}
                loading="lazy"
                decoding="async"
                width="640"
                height="420"
              />
              <div className="example-content">
                <p>{example.niche}</p>
                <h3>{example.name}</h3>
                <span>{example.description}</span>
                <a href="#modelo" aria-label={`Ver modelo para ${example.niche}`}>
                  Ver modelo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function DemoModel() {
  return (
    <section id="modelo" className="demo-section">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Modelo completo"
          title="Veja uma página de exemplo dentro do próprio site"
          text="Este é um modelo fictício para mostrar a estrutura que um pequeno negócio pode receber: apresentação, serviços, fotos, localização, confiança e contato."
        />

        <article className="demo-page" aria-label={`Modelo completo de página para ${demoModel.niche}`}>
          <div className="demo-topbar">
            <strong>{demoModel.name}</strong>
            <span>{demoModel.badge}</span>
          </div>

          <div className="demo-hero">
            <div className="demo-copy">
              <p className="demo-kicker">{demoModel.niche}</p>
              <h3>{demoModel.headline}</h3>
              <p>{demoModel.subtitle}</p>
              <div className="demo-actions">
                <Button>{demoModel.primaryCta}</Button>
                <Button href="#demo-servicos" variant="secondary">
                  {demoModel.secondaryCta}
                </Button>
              </div>
              <div className="demo-highlights">
                {demoModel.highlights.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            <img src={demoModel.image} alt="Modelo de página para barbearia local" loading="lazy" decoding="async" />
          </div>

          <div id="demo-servicos" className="demo-services">
            <div className="demo-block-heading">
              <span>Serviços</span>
              <h4>Preços claros para o cliente decidir mais rápido</h4>
            </div>
            <div className="demo-service-grid">
              {demoModel.services.map((service) => (
                <div className="demo-service" key={service.name}>
                  <div>
                    <h5>{service.name}</h5>
                    <p>{service.text}</p>
                  </div>
                  <strong>{service.price}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="demo-split">
            <div>
              <div className="demo-block-heading">
                <span>Sobre</span>
                <h4>Uma apresentação curta e confiável</h4>
              </div>
              <p>{demoModel.about}</p>
              <ul className="demo-info-list">
                {demoModel.info.map((item) => (
                  <li key={item}>
                    <icons.CheckCircle2 size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="demo-gallery" aria-label="Fotos do modelo">
              {demoModel.gallery.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
              ))}
            </div>
          </div>

          <div className="demo-testimonials">
            {demoModel.testimonials.map((testimonial) => (
              <figure key={testimonial.name}>
                <blockquote>{testimonial.text}</blockquote>
                <figcaption>{testimonial.name}</figcaption>
              </figure>
            ))}
          </div>

          <div className="demo-final">
            <div>
              <span>Gostou desse estilo?</span>
              <h4>Peça uma prévia parecida para o seu negócio</h4>
              <p>A página final muda cores, textos, fotos e seções de acordo com o seu segmento.</p>
            </div>
            <Button>Quero um modelo para meu negócio</Button>
          </div>
        </article>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="inclui" className="section section-muted">
      <div className="section-shell">
        <SectionHeading
          eyebrow="O que sua página pode ter"
          title="Tudo o que o cliente precisa ver antes de entrar em contato"
          text="Você não precisa de um site complicado. Precisa de uma apresentação clara, bonita e fácil de abrir no celular."
        />
        <div className="feature-grid">
          {features.map(({ label, icon: Icon }) => (
            <div className="feature-item" key={label}>
              <Icon size={22} aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Offer() {
  return (
    <section className="section">
      <div className="section-shell offer-panel">
        <div>
          <p className="eyebrow">Oferta inicial</p>
          <h2>Veja sua empresa com uma página profissional antes de pagar</h2>
          <p>
            Você envia as informações principais, nós criamos uma prévia e você decide se quer publicar. Simples, rápido
            e sem risco inicial.
          </p>
        </div>
        <div className="price-box">
          <span>Planos a partir de</span>
          <strong>R$199</strong>
          <small>O valor pode variar conforme o tamanho da página e recursos desejados.</small>
          <Button>Quero ver minha prévia</Button>
        </div>
      </div>
    </section>
  )
}

function Trust() {
  return (
    <section className="section section-muted">
      <div className="section-shell">
        <SectionHeading eyebrow="Confiança" title="Por que funciona para pequenos negócios?" />
        <div className="trust-grid">
          {trustCards.map(({ title, text, icon: Icon }) => (
            <article className="trust-card" key={title}>
              <Icon size={24} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section id="duvidas" className="section">
      <div className="section-shell faq-layout">
        <SectionHeading
          align="left"
          eyebrow="Dúvidas"
          title="Perguntas frequentes"
          text="Respostas diretas para quem quer aparecer melhor na internet sem entrar em um projeto complicado."
        />
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="section-shell">
        <h2>Quer ver como o site do seu negócio poderia ficar?</h2>
        <p>Chame agora, envie nome do negócio, serviços, fotos e endereço. Você recebe uma prévia antes de pagar.</p>
        <Button className="final-button">Chamar no WhatsApp e pedir prévia</Button>
      </div>
    </section>
  )
}

function MobileCTA() {
  return (
    <div className="mobile-cta" aria-label="Chamada rápida para WhatsApp">
      <span>Prévia em até 24h</span>
      <Button>Chamar no WhatsApp</Button>
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div>
          <a href="#inicio" className="brand-link">
            <span className="brand-mark">24</span>
            <span>{brand.name}</span>
          </a>
          <p>{brand.tagline}</p>
        </div>
        <div className="footer-links">
          {navLinks
            .filter((link) => ['#inicio', '#como-funciona', '#exemplos', '#duvidas'].includes(link.href))
            .map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          <a href={whatsappHref} target="_blank" rel="noreferrer">
            Contato via WhatsApp
          </a>
        </div>
        <p className="footer-note">Projeto demonstrativo. Personalize com seus dados reais.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Examples />
        <DemoModel />
        <Features />
        <Offer />
        <Trust />
        <FAQ />
        <FinalCTA />
      </main>
      <MobileCTA />
      <Footer />
    </>
  )
}

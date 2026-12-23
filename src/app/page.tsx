import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  BadgeCheck,
  BellRing,
  Bike,
  CalendarDays,
  ChefHat,
  Clock3,
  ExternalLink,
  GlassWater,
  HeartHandshake,
  Leaf,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Package,
  Recycle,
  Send,
  Sparkles,
  Sprout,
  Star,
  UtensilsCrossed
} from "lucide-react";
import { getGardenContent } from "@/lib/content";
import { moneyBRL, timeRange, whatsappUrl } from "@/lib/format";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getGardenContent();

  return {
    title: content.settings.seoTitle,
    description: content.settings.seoDescription,
    openGraph: {
      title: content.settings.brandName,
      description: content.settings.seoDescription,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${content.settings.brandName} — comida vegetal com sabor de verdade`
        }
      ],
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: content.settings.brandName,
      description: content.settings.seoDescription,
      images: ["/og.png"]
    }
  };
}

function operationLabel(status: string) {
  if (status === "open") return "Aberto hoje";
  if (status === "closed") return "Fechado hoje";
  return "Consulte o atendimento";
}

function serviceDateLabel(date: string) {
  const parsedDate = new Date(`${date}T12:00:00Z`);

  if (Number.isNaN(parsedDate.getTime())) return date;

  const formatted = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    timeZone: "UTC"
  }).format(parsedDate);

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function NewTabHint() {
  return <span className="sr-only"> (abre em uma nova guia)</span>;
}

export default async function Home() {
  const content = await getGardenContent();
  const { settings, dailyMenu, operation } = content;
  const lunchHours = timeRange(dailyMenu.serviceStart, dailyMenu.serviceEnd);
  const reserveMessage = `Olá, Garden! Quero reservar o almoço de hoje. Vi no site: ${dailyMenu.title}. Almoço ${moneyBRL(
    dailyMenu.price
  )} ou almoço com limonada ${moneyBRL(dailyMenu.lemonadePrice)}.`;
  const generalMessage = "Olá, Garden! Vim pelo site e gostaria de falar com vocês.";
  const reserveUrl = whatsappUrl(settings.whatsappPhone, reserveMessage);
  const generalUrl = whatsappUrl(settings.whatsappPhone, generalMessage);
  const deliveryUrl = whatsappUrl(
    settings.whatsappPhone,
    "Olá, Garden! Quero consultar entrega para o almoço de hoje."
  );
  const instagramUrl = `https://www.instagram.com/${settings.instagramHandle}`;
  const formattedServiceDate = serviceDateLabel(dailyMenu.serviceDate);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label={`${settings.brandName} — início`}>
          <Image
            src="/assets/images/garden-logo.jpg"
            alt=""
            width={52}
            height={52}
            priority
          />
          <span className="brand-copy">
            <strong>{settings.shortName}</strong>
            <small>Cozinha vegetal</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#menu">Menu de hoje</a>
          <a href="#experiencia">A experiência</a>
          <a href="#encomendas">Encomendas</a>
          <a href="#local">Como chegar</a>
          <a
            className="nav-cta"
            href={reserveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle aria-hidden="true" />
            Reservar
            <NewTabHint />
          </a>
        </nav>
        <details className="mobile-nav">
          <summary
            role="button"
            aria-label="Menu de navegação"
            aria-controls="mobile-navigation-panel"
          >
            <MenuIcon aria-hidden="true" />
            <span>Menu</span>
          </summary>
          <nav
            className="mobile-nav-panel"
            id="mobile-navigation-panel"
            aria-label="Navegação principal em telas pequenas"
          >
            <a href="#menu">Menu de hoje</a>
            <a href="#experiencia">A experiência</a>
            <a href="#encomendas">Encomendas</a>
            <a href="#local">Como chegar</a>
            <a href={reserveUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              Reservar pelo WhatsApp
              <NewTabHint />
            </a>
          </nav>
        </details>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <Image
            className="hero-bg"
            src="/assets/images/garden-night-bar.png"
            alt="Entrada acolhedora do Garden Bistrô, cercada por plantas e luz quente"
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-scrim" />
          <div className="hero-grain" aria-hidden="true" />

          <div className="hero-shell">
            <div className="hero-content">
              <div className={`live-status ${operation.status}`}>
                <span aria-hidden="true" />
                {operationLabel(operation.status)} · {lunchHours}
              </div>
              <p className="eyebrow light">Almoço vegano · Balneário Piçarras</p>
              <h1 id="hero-title">Almoço vegetal feito à mão, para hoje.</h1>
              <p className="hero-copy">
                Cozinhado com amor, ingredientes de verdade e o cuidado de quem
                recebe a comunidade em volta da mesa.
              </p>
              <div className="hero-actions" role="group" aria-label="Ações principais">
                <a
                  className="button primary"
                  href={reserveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle aria-hidden="true" />
                  Reservar almoço de hoje
                  <NewTabHint />
                </a>
                <a className="button glass" href="#menu">
                  <UtensilsCrossed aria-hidden="true" />
                  Ver o prato primeiro
                </a>
              </div>
              <p className="hero-reassurance">
                <BadgeCheck aria-hidden="true" />
                Mensagem pronta · atendimento direto com o Garden
              </p>
              <div className="hero-details" role="list" aria-label="Informações rápidas">
                <span role="listitem">
                  <MapPin aria-hidden="true" /> Centro, Balneário Piçarras
                </span>
                <span role="listitem">
                  <Clock3 aria-hidden="true" /> {settings.regularHours}
                </span>
              </div>
            </div>

            <a className="hero-menu-card" href="#menu" aria-label="Ver o prato de hoje">
              <div>
                <span className="card-kicker">Na mesa hoje</span>
                <strong>{dailyMenu.title}</strong>
                <p>{dailyMenu.description}</p>
              </div>
              <div className="hero-menu-footer">
                <span>A partir de {moneyBRL(dailyMenu.price)}</span>
                <span className="circle-arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
              </div>
            </a>
          </div>
        </section>

        <section className="trust-strip" role="list" aria-label="Diferenciais do Garden">
          <div role="listitem">
            <Leaf aria-hidden="true" />
            <span><strong>100% vegetal</strong><small>Comida natural, colorida e nutritiva</small></span>
          </div>
          <div role="listitem">
            <ChefHat aria-hidden="true" />
            <span><strong>Feito à mão</strong><small>Preparado no dia, com tempo e cuidado</small></span>
          </div>
          <div role="listitem">
            <HeartHandshake aria-hidden="true" />
            <span><strong>Da comunidade</strong><small>Uma mesa para encontros e boas conversas</small></span>
          </div>
          <div role="listitem">
            <MessageCircle aria-hidden="true" />
            <span><strong>Reserva direta</strong><small>Sem intermediários, falando com a gente</small></span>
          </div>
        </section>

        <section className="section menu-section" id="menu" aria-labelledby="menu-title">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Menu de hoje</p>
              <h2 id="menu-title">Feito hoje, para comer hoje.</h2>
            </div>
            <p>
              Um prato completo, preparado no dia e servido em um ambiente tranquilo.
              Reserve para comer aqui, retirar ou consultar entrega.
            </p>
          </div>

          <div className="menu-layout">
            <article className="daily-menu-card">
              <div className="menu-card-topline">
                <span className={`status ${operation.status}`}>
                  <span aria-hidden="true" />
                  {operationLabel(operation.status)}
                </span>
                <span>{formattedServiceDate}</span>
              </div>

              <figure className="menu-photo">
                {dailyMenu.imageUrl ? (
                  <img
                    src={dailyMenu.imageUrl}
                    alt={dailyMenu.imageAlt}
                    width="1200"
                    height="900"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <Image
                    src="/assets/images/plato-garden.jpg"
                    alt="Prato vegano artesanal servido no Garden Bistrô"
                    fill
                    sizes="(max-width: 780px) 100vw, 760px"
                  />
                )}
              </figure>

              <div className="menu-title-row">
                <div>
                  <p className="card-kicker">Prato completo</p>
                  <h3>{dailyMenu.title}</h3>
                </div>
                <div className="starting-price">
                  <span>a partir de</span>
                  <strong>{moneyBRL(dailyMenu.price)}</strong>
                </div>
              </div>

              <p className="today-dish">{dailyMenu.description}</p>

              <div className="menu-facts" role="list" aria-label="Informações do almoço">
                <div role="listitem">
                  <Clock3 aria-hidden="true" />
                  <span><small>Serviço</small><strong>{lunchHours}</strong></span>
                </div>
                <div role="listitem">
                  <UtensilsCrossed aria-hidden="true" />
                  <span><small>Opções</small><strong>Local ou retirada</strong></span>
                </div>
                <div role="listitem">
                  <Bike aria-hidden="true" />
                  <span><small>Entrega</small><strong>Sob consulta</strong></span>
                </div>
              </div>

              <div className="price-panel" role="list" aria-label="Valores do almoço">
                <div role="listitem">
                  <span>Almoço</span>
                  <strong>{moneyBRL(dailyMenu.price)}</strong>
                </div>
                <div className="featured-price" role="listitem">
                  <span><GlassWater aria-hidden="true" /> Almoço + limonada</span>
                  <strong>{moneyBRL(dailyMenu.lemonadePrice)}</strong>
                </div>
              </div>

              <div className="reservation-note">
                <BadgeCheck aria-hidden="true" />
                <p><strong>Reserve com tranquilidade.</strong> A mensagem já vai com o prato e os valores de hoje.</p>
              </div>

              <div className="card-actions">
                <a
                  className="button primary"
                  href={reserveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Send aria-hidden="true" />
                  Reservar almoço
                  <NewTabHint />
                </a>
                <a
                  className="button outline"
                  href={deliveryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar entrega
                  <NewTabHint />
                </a>
              </div>
            </article>

            <aside className="menu-aside" aria-label="Como funciona">
              <article className="notice-card">
                <div className="round-icon"><BellRing aria-hidden="true" /></div>
                <p className="card-kicker">Aviso do dia</p>
                <h3>Antes de sair de casa</h3>
                <p>{operation.noticeText}</p>
                <a
                  className="inline-link"
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver stories <ArrowUpRight aria-hidden="true" />
                  <NewTabHint />
                </a>
              </article>

              <article className="how-card">
                <p className="card-kicker">É simples</p>
                <h3>Do site para a mesa.</h3>
                <ol role="list">
                  <li><span>1</span><p><strong>Veja o prato</strong>Confira o menu, horário e valores.</p></li>
                  <li><span>2</span><p><strong>Chame no WhatsApp</strong>Reserve em uma conversa direta.</p></li>
                  <li><span>3</span><p><strong>Venha aproveitar</strong>Coma aqui ou combine a retirada.</p></li>
                </ol>
              </article>
            </aside>
          </div>
        </section>

        <section className="experience-section" id="experiencia" aria-labelledby="experience-title">
          <div className="experience-image-wrap">
            <Image
              className="experience-image"
              src="/assets/images/garden-chef.jpg"
              alt="Chef do Garden Bistrô apresentando sua cozinha em meio ao jardim"
              fill
              sizes="(max-width: 900px) 100vw, 52vw"
            />
            <span className="image-badge"><Sparkles aria-hidden="true" /> Cozinha com presença</span>
          </div>
          <div className="experience-copy">
            <p className="eyebrow light">A experiência Garden</p>
            <h2 id="experience-title">Feito à mão. Servido em comunidade.</h2>
            <p className="experience-lead">
              Além de bistrô, somos um espaço de encontro. A comida é o começo:
              sabor, natureza e boas conversas dividem a mesma mesa.
            </p>
            <div className="values-list" role="list" aria-label="Valores do Garden">
              <div role="listitem"><ChefHat aria-hidden="true" /><span><strong>Receitas feitas à mão</strong><small>Cuidado do primeiro corte até o prato servido.</small></span></div>
              <div role="listitem"><Sprout aria-hidden="true" /><span><strong>Ingredientes de verdade</strong><small>Comida vegetal, fresca e cheia de vida.</small></span></div>
              <div role="listitem"><HeartHandshake aria-hidden="true" /><span><strong>Uma mesa de encontros</strong><small>Atendimento próximo, simples e sem pressa.</small></span></div>
            </div>
            <a className="inline-link light-link" href="#local">
              Conhecer o espaço <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="section" id="encomendas" aria-labelledby="orders-title">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Para levar</p>
              <h2 id="orders-title">Um pouco do Garden na sua casa.</h2>
            </div>
            <p>
              Comida vegetal prática para a semana, pedidos especiais e sabores
              autorais preparados sob consulta.
            </p>
          </div>

          <div className="product-grid">
            <article className="product-card">
              <div className="product-card-head">
                <span className="round-icon"><Package aria-hidden="true" /></span>
                <span className="product-number">01</span>
              </div>
              <p className="card-kicker">Sob consulta</p>
              <h3>{content.offerings.frozen.title}</h3>
              <p>{content.offerings.frozen.body}</p>
              <a
                className="card-link"
                href={whatsappUrl(settings.whatsappPhone, content.offerings.frozen.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar lista <ArrowUpRight aria-hidden="true" />
                <NewTabHint />
              </a>
            </article>

            <article className="product-card sun-card">
              <div className="product-card-head">
                <span className="round-icon"><UtensilsCrossed aria-hidden="true" /></span>
                <span className="product-number">02</span>
              </div>
              <p className="card-kicker">Para experiências</p>
              <h3>{content.offerings.sandwiches.title}</h3>
              <p>{content.offerings.sandwiches.body}</p>
              <a
                className="card-link"
                href={whatsappUrl(settings.whatsappPhone, content.offerings.sandwiches.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Saber mais <ArrowUpRight aria-hidden="true" />
                <NewTabHint />
              </a>
            </article>

            <article className="product-card dark-card">
              <div className="product-card-head">
                <span className="round-icon"><ChefHat aria-hidden="true" /></span>
                <span className="product-number">03</span>
              </div>
              <p className="card-kicker">Feito para você</p>
              <h3>{content.offerings.special.title}</h3>
              <p>{content.offerings.special.body}</p>
              <a
                className="card-link"
                href={whatsappUrl(settings.whatsappPhone, content.offerings.special.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Conversar com o Garden <ArrowUpRight aria-hidden="true" />
                <NewTabHint />
              </a>
            </article>
          </div>
        </section>

        <section className="events-section" id="eventos" aria-labelledby="events-title">
          <div className="events-shell">
            <div className="events-intro">
              <div>
                <p className="eyebrow light">Eventos & encontros</p>
                <h2 id="events-title">Experiências que ficam na memória.</h2>
              </div>
              <p>
                Menus especiais, celebrações e parcerias que unem gastronomia,
                bem-estar, arte e natureza.
              </p>
            </div>

            <div className="event-grid">
              {content.events.map((event, index) => (
                <article className="event-card" key={event.id}>
                  <div className="event-card-top">
                    <span>0{index + 1}</span>
                    <CalendarDays aria-hidden="true" />
                  </div>
                  <p className="card-kicker">{event.kicker}</p>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <a
                    className="card-link"
                    href={whatsappUrl(settings.whatsappPhone, event.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Falar sobre este evento <ArrowUpRight aria-hidden="true" />
                    <NewTabHint />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section location-section" id="local" aria-labelledby="location-title">
          <div className="location-copy">
            <p className="eyebrow">Venha nos visitar</p>
            <h2 id="location-title">Uma mesa esperando por você.</h2>
            <p className="location-lead">
              Estamos no Centro de Balneário Piçarras, em um espaço acolhedor entre
              plantas, madeira e luz quente.
            </p>
            <div className="location-details" role="list" aria-label="Contato e localização">
              <div role="listitem"><MapPin aria-hidden="true" /><span><small>Endereço</small><strong>{settings.address}</strong></span></div>
              <div role="listitem"><Clock3 aria-hidden="true" /><span><small>Almoço</small><strong>{settings.regularHours}</strong></span></div>
              <div role="listitem"><AtSign aria-hidden="true" /><span><small>Instagram</small><a href={instagramUrl} target="_blank" rel="noopener noreferrer">@{settings.instagramHandle}<NewTabHint /></a></span></div>
            </div>
            <a
              className="google-trust-card"
              href={settings.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="google-mark"><Star aria-hidden="true" /></span>
              <span>
                <small>Garden no Google</small>
                <strong>Veja fotos, avaliações e informações do local</strong>
              </span>
              <ArrowUpRight aria-hidden="true" />
              <NewTabHint />
            </a>
            <div className="hero-actions">
              <a
                className="button primary"
                href={settings.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin aria-hidden="true" />
                Abrir rota
                <NewTabHint />
              </a>
              <a
                className="button outline"
                href={generalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                Tirar uma dúvida
                <NewTabHint />
              </a>
            </div>
          </div>

          <div className="map-panel">
            <iframe
              src={settings.googleMapsEmbed}
              title="Mapa para Garden Bistrô Vegano"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <a href={settings.mapsUrl} target="_blank" rel="noopener noreferrer">
              <span><ExternalLink aria-hidden="true" /> Ver perfil e rota no Google</span>
              <ArrowRight aria-hidden="true" />
              <NewTabHint />
            </a>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="final-cta-title">
          <div className="final-cta-mark"><Recycle aria-hidden="true" /></div>
          <p className="eyebrow light">Feito hoje para você</p>
          <h2 id="final-cta-title">Seu almoço já pode ficar reservado.</h2>
          <p>Uma mensagem, uma conversa direta e uma mesa esperando por você.</p>
          <a
            className="button primary"
            href={reserveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle aria-hidden="true" />
            Reservar almoço de hoje
            <NewTabHint />
          </a>
        </section>
      </main>

      <a
        className="floating-whatsapp"
        href={reserveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Reservar almoço pelo WhatsApp (abre em uma nova guia)"
      >
        <MessageCircle aria-hidden="true" />
        <span>Reservar almoço</span>
        <NewTabHint />
      </a>

      <footer className="site-footer">
        <div className="footer-brand">
          <Image src="/assets/images/garden-logo.jpg" alt="" width={48} height={48} />
          <span><strong>{settings.brandName}</strong><small>Comida vegetal · natureza · encontro</small></span>
        </div>
        <nav className="footer-links" aria-label="Navegação do rodapé">
          <a href="#menu">Menu de hoje</a>
          <a href="#encomendas">Encomendas</a>
          <a href="#eventos">Eventos</a>
          <a href="#local">Local</a>
        </nav>
        <p>© {new Date().getFullYear()} Garden Bistrô. Feito com cuidado em Balneário Piçarras.</p>
      </footer>
    </>
  );
}

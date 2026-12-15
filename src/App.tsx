import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { Documents, KeyOrnament, Landmark, Quill } from './Artwork';
import { About, Contact, ENotary, Specialties } from './Information';
import { Services } from './Services';
import { EmailLink, PhoneLink, phone } from './ContactLinks';
import { useQualia } from './Qualia';

export const pages = [
  {
    path: '/',
    label: 'Home',
    title: 'Title & Settlement Services in DC, Maryland & Virginia | Premier Title',
    description:
      'Premier Title & Settlement Co. has served DC, Maryland and Virginia since 2006. Explore title insurance and closing services or get an instant quote.'
  },
  {
    path: '/services',
    label: 'Services',
    heading: 'Our Services',
    component: Services,
    title: 'Title Searches, Title Insurance & Deeds | Premier Title',
    description:
      'Learn what a title search covers, compare owner’s and lender’s policies, and explore deed and settlement services for your next closing.',
    service: 'Title searches, title insurance and settlement services'
  },
  {
    path: '/specialties',
    label: 'Specialties',
    component: Specialties,
    title: 'Commercial Closings & 1031 Exchanges | Premier Title',
    description:
      'Explore support for commercial real estate closings, 1031 exchanges, FIRPTA, estate matters and construction loans in DC, Maryland and Virginia.',
    service: 'Commercial real estate closings and 1031 exchanges'
  },
  {
    path: '/enotary',
    label: 'eNotary',
    heading: 'Electronic Notary Service',
    component: ENotary,
    title: 'Electronic Notary Services | Premier Title',
    description:
      'Find out how electronic notarization works, what identification to prepare and how to contact Premier Title about your document and location.',
    service: 'Electronic notarization'
  },
  {
    path: '/about',
    label: 'About',
    heading: 'Our History',
    component: About,
    title: 'About Premier Title & Settlement Co. | Serving the Region Since 2006',
    description:
      'Meet the title agent and real estate attorneys supporting Premier Title’s residential and commercial closings in DC, Maryland and Virginia.',
    schemaType: 'AboutPage'
  },
  {
    path: '/contact',
    label: 'Contact',
    component: Contact,
    title: 'Contact Premier Title & Settlement Co. | Quotes & Closings',
    description: `Call Maryann Lee at ${phone} or email Premier Title about settlement fees, title insurance, an upcoming closing or electronic notarization.`,
    schemaType: 'ContactPage'
  }
];

const features = [
  {
    href: '/services',
    title: 'Title Services',
    icon: Documents,
    summary: 'Title searches, examinations, and insurance for owners and lenders.'
  },
  {
    href: '/specialties',
    title: 'Specialties',
    icon: Landmark,
    summary: 'Commercial transactions, 1031 exchanges, estate and trust matters, and more.'
  },
  {
    href: '/enotary',
    title: 'eNotary',
    icon: Quill,
    summary: 'Secure electronic notarization for clients in the U.S. and abroad.'
  }
];

function Brand() {
  return (
    <a className="brand" href="/">
      <img src="/mark.svg" width="51" height="50" alt="" />
      <span>
        Premier Title<small>&amp; Settlement Co.</small>
      </span>
    </a>
  );
}

type Widget = ReturnType<typeof useQualia>;

function Header({ path, widget }: { path: string; widget: Widget }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setExpanded(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && expanded) {
          setExpanded(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap header-row">
        <Brand />
        <button
          ref={toggle}
          className="toggle"
          aria-expanded={expanded}
          aria-controls="navigation"
          aria-label={expanded ? 'Close menu' : 'Open menu'}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={expanded ? 'expanded' : ''}>
          {pages.map(({ path: href, label }) => (
            <a href={href} key={href} aria-current={path === href ? 'page' : undefined}>
              {label}
            </a>
          ))}
          <button
            className="portal"
            onClick={() => {
              setExpanded(false);
              widget.open('closings');
            }}
            aria-busy={widget.waiting}
          >
            {widget.waiting ? 'Loading Qualia…' : 'Access Your Closings'} <ArrowUpRight size={19} />
          </button>
        </nav>
      </div>
    </header>
  );
}

function Quote({ widget }: { widget: Widget }) {
  return (
    <button className="primary" aria-busy={widget.waiting} onClick={() => widget.open('quote')}>
      {widget.waiting ? 'Loading Qualia…' : 'Get an Instant Quote'} <ArrowRight size={21} />
    </button>
  );
}

function Home({ widget }: { widget: Widget }) {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <KeyOrnament />
          <h1>
            Welcome to <br />
            Premier Title<span>.</span>
          </h1>
          <p>Serving DC, Maryland, and Virginia since 2006.</p>
          <Quote widget={widget} />
        </div>
      </section>
      <section className="wrap features" aria-label="Explore our services">
        {features.map(({ href, title, icon: Icon, summary }) => (
          <a key={href} href={href}>
            <Icon />
            <h2>
              {title} <ArrowRight size={23} />
            </h2>
            <p>{summary}</p>
          </a>
        ))}
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <Brand />
          <PhoneLink />
          <EmailLink />
        </div>
        <div className="footer-end">
          <span>Serving DC, Maryland, and Virginia since 2006.</span>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

export function App({ path }: { path: string }) {
  const widget = useQualia();
  const page = pages.find((item) => item.path === path);
  const Content = page?.component;
  return (
    <>
      <Header path={path} widget={widget} />
      <main>
        {Content ? (
          <>
            <section className="banner">
              <div className="wrap">
                <KeyOrnament />
                <h1>{page.heading || page.label}</h1>
              </div>
            </section>
            <div className="wrap inner">
              <div>
                <Content />
              </div>
              <aside>
                <Quote widget={widget} />
              </aside>
            </div>
          </>
        ) : page ? (
          <Home widget={widget} />
        ) : (
          <div className="wrap missing">
            <h1>Page not found</h1>
            <p>The page may have moved or the link may be outdated.</p>
            <div className="missing-links">
              <a href="/">Return home</a>
              <a href="/services">Our services</a>
              <a href="/contact">Contact us</a>
            </div>
          </div>
        )}
      </main>
      <Footer />
      {widget.fallback}
    </>
  );
}

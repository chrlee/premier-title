import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { Documents, KeyOrnament, Landmark, Quill } from './Artwork';
import { About, Contact, ENotary, Specialties } from './Information';
import { Services } from './Services';
import { EmailLink, PhoneLink } from './ContactLinks';
import { useQualia } from './Qualia';

export const pages = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services', title: 'Our Services', component: Services },
  { path: '/specialties', label: 'Specialties', component: Specialties },
  { path: '/enotary', label: 'eNotary', title: 'Electronic Notary Service', component: ENotary },
  { path: '/about', label: 'About', title: 'Our History', component: About },
  { path: '/contact', label: 'Contact', component: Contact }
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
              widget.open();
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
    <button className="primary" aria-busy={widget.waiting} onClick={widget.open}>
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
                <h1>{page.title || page.label}</h1>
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
            <a href="/">Return home</a>
          </div>
        )}
      </main>
      <Footer />
      {widget.fallback}
    </>
  );
}

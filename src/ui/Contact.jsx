import React, { useRef } from 'react';

const Icons = {
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.4c0-3.1-1.65-4.54-3.85-4.54-1.78 0-2.57.98-3.02 1.67V8.5h-3.37c.04.95 0 11.5 0 11.5h3.37v-6.42c0-.34.03-.69.13-.93.27-.69.89-1.4 1.94-1.4 1.37 0 1.92 1.05 1.92 2.59V20h3.38v-6.6Z" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 5 5l1.3-2 4 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
    </svg>
  ),
};

function Magnetic({ className, label, children, onClick, href, target, rel }) {
  const ref = useRef(null);
  const Element = href ? 'a' : 'button';
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.35;
    const y = (e.clientY - r.top - r.height / 2) * 0.35;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => (ref.current.style.transform = '');
  return (
    <Element
      type={href ? undefined : 'button'}
      href={href}
      target={target}
      rel={rel}
      ref={ref}
      className={className}
      aria-label={label}
      onMouseMove={onMove}
      onMouseLeave={reset}
      onClick={onClick}
    >
      {children}
    </Element>
  );
}

export default function Contact() {
  return (
    <div className="ct">
      <span className="mono dim">(07) Contact</span>
      <h2 className="ct-title">
        <span className="ln">
          <span>Let’s build</span>
        </span>
        <span className="ln">
          <span>
            something <em>rare.</em>
          </span>
        </span>
      </h2>
      <div className="ct-row">
        <div className="socials">
          <Magnetic
            className="soc"
            label="Email"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=omprakashmishra79801%40gmail.com"
          >
            {Icons.mail}
          </Magnetic>
          <Magnetic className="soc" label="LinkedIn" href="https://www.linkedin.com/in/om-prakash-mishra-86375832a">
            {Icons.linkedin}
          </Magnetic>
          <Magnetic className="soc" label="Phone" href="tel:+917980116887">
            {Icons.phone}
          </Magnetic>
        </div>
        <Magnetic
          className="resume"
          label="Résumé"
          href="https://drive.google.com/file/d/13shMHfFz3hOtXgOjxp-ddgsou13xGuE2/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="resume-ic">{Icons.arrow}</span>
          <span className="resume-txt">Résumé</span>
          <span className="resume-fill" />
        </Magnetic>
      </div>
      <footer className="foot">
        <span className="mono dim">© Om Prakash Mishra</span>
        <span className="mono dim">Full Stack · AIML</span>
      </footer>
    </div>
  );
}

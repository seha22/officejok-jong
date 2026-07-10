/* @ds-bundle: {"format":4,"namespace":"OfficeJokDesignSystem_a3238d","components":[{"name":"Badge","sourcePath":"components/badge/Badge.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"FeatureCard","sourcePath":"components/cards/FeatureCard.jsx"},{"name":"LiveryBand","sourcePath":"components/editorial/editorial.jsx"},{"name":"CTABand","sourcePath":"components/editorial/editorial.jsx"},{"name":"Footer","sourcePath":"components/editorial/editorial.jsx"},{"name":"TextInput","sourcePath":"components/forms/TextInput.jsx"},{"name":"HeroBand","sourcePath":"components/hero/HeroBand.jsx"},{"name":"TopNav","sourcePath":"components/navigation/TopNav.jsx"},{"name":"SpecCell","sourcePath":"components/spec/SpecCell.jsx"}],"sourceHashes":{"components/badge/Badge.jsx":"04ced9b8671e","components/buttons/Button.jsx":"10b9d8e7a443","components/cards/FeatureCard.jsx":"a3ee0aad4ac4","components/editorial/editorial.jsx":"eff559204af3","components/forms/TextInput.jsx":"f3b88663e10b","components/hero/HeroBand.jsx":"32992d067dd2","components/navigation/TopNav.jsx":"c124942797eb","components/spec/SpecCell.jsx":"4fd8858293e2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.OfficeJokDesignSystem_a3238d = window.OfficeJokDesignSystem_a3238d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/badge/Badge.jsx
try { (() => {
function Badge({
  variant = 'dark',
  children
}) {
  const variants = {
    dark: {
      background: 'var(--canvas-elevated)',
      color: 'var(--ink)',
      border: '1px solid var(--hairline)'
    },
    primary: {
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      border: 'none'
    },
    light: {
      background: 'var(--surface-strong-light)',
      color: 'var(--body-on-light)',
      border: '1px solid var(--hairline-on-light)'
    }
  };
  return React.createElement('span', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption-upper)',
      fontWeight: 'var(--fw-semi)',
      letterSpacing: 'var(--ls-caption-upper)',
      textTransform: 'uppercase',
      lineHeight: 'var(--lh-caption)',
      borderRadius: 'var(--rounded-full)',
      padding: '4px 12px',
      display: 'inline-block',
      whiteSpace: 'nowrap',
      ...variants[variant]
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/badge/Badge.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function Button({
  variant = 'primary',
  disabled = false,
  onClick,
  type = 'button',
  children
}) {
  const base = {
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--fs-button)',
    fontWeight: 'var(--fw-strong)',
    letterSpacing: 'var(--ls-button)',
    textTransform: 'uppercase',
    lineHeight: 'var(--lh-button)',
    height: '48px',
    padding: '0 32px',
    borderRadius: 'var(--rounded-none)',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.15s ease',
    whiteSpace: 'nowrap',
    textDecoration: 'none'
  };
  const variants = {
    primary: {
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      border: 'none'
    },
    'outline-dark': {
      background: 'transparent',
      color: 'var(--ink)',
      border: '1px solid var(--ink)'
    },
    'outline-light': {
      background: 'transparent',
      color: 'var(--body-on-light)',
      border: '1px solid var(--body-on-light)'
    },
    tertiary: {
      background: 'transparent',
      color: 'var(--ink)',
      border: 'none',
      padding: '0',
      height: 'auto',
      fontSize: 'var(--fs-body-sm)'
    }
  };
  return React.createElement('button', {
    style: {
      ...base,
      ...variants[variant]
    },
    disabled,
    onClick,
    type
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/cards/FeatureCard.jsx
try { (() => {
function FeatureCard({
  variant = 'dark',
  imageSrc,
  imageAlt = '',
  label,
  title,
  body,
  cta,
  onClick
}) {
  const isDark = variant === 'dark';
  const bg = isDark ? 'var(--canvas-elevated)' : 'var(--canvas-light)';
  const titleColor = isDark ? 'var(--ink)' : 'var(--body-on-light)';
  const bodyColor = isDark ? 'var(--body)' : 'var(--muted)';
  const ctaColor = isDark ? 'var(--ink)' : 'var(--body-on-light)';
  const borderColor = isDark ? 'var(--hairline)' : 'var(--hairline-on-light)';
  return React.createElement('div', {
    style: {
      background: bg,
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--rounded-none)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      fontFamily: 'var(--font-sans)'
    }
  }, imageSrc && React.createElement('div', {
    style: {
      width: '100%',
      aspectRatio: '16/9',
      background: isDark ? '#222' : '#eee',
      overflow: 'hidden',
      flexShrink: 0
    }
  }, React.createElement('img', {
    src: imageSrc,
    alt: imageAlt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })), !imageSrc && React.createElement('div', {
    style: {
      width: '100%',
      aspectRatio: '16/9',
      background: isDark ? '#222' : '#eee',
      flexShrink: 0
    }
  }), React.createElement('div', {
    style: {
      padding: 'var(--space-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xxs)'
    }
  }, label && React.createElement('div', {
    style: {
      fontSize: 'var(--fs-caption-upper)',
      fontWeight: 'var(--fw-semi)',
      letterSpacing: 'var(--ls-caption-upper)',
      textTransform: 'uppercase',
      color: 'var(--muted)',
      lineHeight: 'var(--lh-caption)'
    }
  }, label), title && React.createElement('div', {
    style: {
      fontSize: 'var(--fs-display-md)',
      fontWeight: 'var(--fw-display)',
      letterSpacing: 'var(--ls-display-md)',
      lineHeight: 'var(--lh-display-md)',
      color: titleColor
    }
  }, title), body && React.createElement('div', {
    style: {
      fontSize: 'var(--fs-body-md)',
      fontWeight: 'var(--fw-body)',
      color: bodyColor,
      lineHeight: 'var(--lh-body)',
      marginTop: 'var(--space-xxs)'
    }
  }, body), cta && React.createElement('div', {
    onClick,
    style: {
      marginTop: 'var(--space-xs)',
      fontSize: 'var(--fs-button)',
      fontWeight: 'var(--fw-strong)',
      letterSpacing: 'var(--ls-button)',
      textTransform: 'uppercase',
      color: ctaColor,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px'
    }
  }, cta, ' →')));
}
Object.assign(__ds_scope, { FeatureCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/FeatureCard.jsx", error: String((e && e.message) || e) }); }

// components/editorial/editorial.jsx
try { (() => {
function LiveryBand({
  headline,
  subhead
}) {
  return React.createElement('section', {
    style: {
      background: 'var(--primary)',
      padding: 'var(--space-xxl) var(--space-xl)',
      fontFamily: 'var(--font-sans)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-sm)',
      textAlign: 'center'
    }
  }, headline && React.createElement('h2', {
    style: {
      margin: 0,
      fontSize: 'var(--fs-display-lg)',
      fontWeight: 'var(--fw-display)',
      letterSpacing: 'var(--ls-display-lg)',
      lineHeight: 'var(--lh-display-lg)',
      color: 'var(--on-primary)'
    }
  }, headline), subhead && React.createElement('p', {
    style: {
      margin: 0,
      fontSize: 'var(--fs-body-md)',
      fontWeight: 'var(--fw-body)',
      color: 'rgba(255,255,255,0.8)',
      lineHeight: 'var(--lh-body)',
      maxWidth: '480px'
    }
  }, subhead));
}
function CTABand({
  headline,
  ctaLabel,
  onCta
}) {
  return React.createElement('section', {
    style: {
      background: 'var(--canvas)',
      padding: 'var(--space-xxl) var(--space-xl)',
      fontFamily: 'var(--font-sans)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-md)',
      textAlign: 'center',
      borderTop: '1px solid var(--hairline)'
    }
  }, headline && React.createElement('h2', {
    style: {
      margin: 0,
      fontSize: 'var(--fs-display-lg)',
      fontWeight: 'var(--fw-display)',
      letterSpacing: 'var(--ls-display-lg)',
      lineHeight: 'var(--lh-display-lg)',
      color: 'var(--ink)',
      maxWidth: '700px'
    }
  }, headline), ctaLabel && React.createElement('button', {
    onClick: onCta,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-button)',
      fontWeight: 'var(--fw-strong)',
      letterSpacing: 'var(--ls-button)',
      textTransform: 'uppercase',
      height: '48px',
      padding: '0 32px',
      borderRadius: 'var(--rounded-none)',
      border: 'none',
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      cursor: 'pointer'
    }
  }, ctaLabel));
}
function Footer({
  columns = [],
  brandName = 'OfficeJok'
}) {
  const defaultColumns = columns.length ? columns : [{
    heading: 'Models',
    links: ['All Models', 'GT', 'Spider', 'Special Series']
  }, {
    heading: 'Formula 1',
    links: ['Scuderia', 'Calendar', 'Drivers', 'Results']
  }, {
    heading: 'Lifestyle',
    links: ['Collections', 'Experiences', 'Accessories']
  }, {
    heading: 'Owners',
    links: ['My Ferrari', 'Service', 'Genuine Parts', 'Warranty']
  }, {
    heading: 'Company',
    links: ['About', 'Press', 'Careers', 'Sustainability']
  }];
  return React.createElement('footer', {
    style: {
      background: 'var(--canvas)',
      padding: 'var(--space-xl) var(--space-xl) var(--space-lg)',
      fontFamily: 'var(--font-sans)',
      borderTop: '1px solid var(--hairline)'
    }
  }, React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: 'var(--space-md)',
      marginBottom: 'var(--space-xl)'
    }
  }, ...defaultColumns.map((col, i) => React.createElement('div', {
    key: i,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xs)'
    }
  }, React.createElement('div', {
    style: {
      fontSize: 'var(--fs-caption-upper)',
      fontWeight: 'var(--fw-semi)',
      letterSpacing: 'var(--ls-caption-upper)',
      textTransform: 'uppercase',
      color: 'var(--ink)',
      marginBottom: 'var(--space-xxs)'
    }
  }, col.heading), ...col.links.map((link, j) => React.createElement('a', {
    key: j,
    href: '#',
    style: {
      fontSize: 'var(--fs-body-sm)',
      fontWeight: 'var(--fw-body)',
      color: 'var(--body)',
      textDecoration: 'none',
      lineHeight: 'var(--lh-nav)'
    }
  }, link))))), React.createElement('div', {
    style: {
      borderTop: '1px solid var(--hairline)',
      paddingTop: 'var(--space-sm)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, React.createElement('span', {
    style: {
      fontWeight: 'var(--fw-strong)',
      fontSize: '13px',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: 'var(--primary)'
    }
  }, brandName), React.createElement('span', {
    style: {
      fontSize: 'var(--fs-caption)',
      color: 'var(--muted)',
      fontWeight: 'var(--fw-body)'
    }
  }, `© ${new Date().getFullYear()} OfficeJok. All rights reserved.`)));
}
Object.assign(__ds_scope, { LiveryBand, CTABand, Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/editorial.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextInput.jsx
try { (() => {
function TextInput({
  variant = 'dark',
  placeholder,
  value,
  onChange,
  disabled = false,
  type = 'text',
  name
}) {
  const isDark = variant === 'dark';
  return React.createElement('input', {
    type,
    name,
    placeholder,
    value,
    onChange,
    disabled,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-md)',
      fontWeight: 'var(--fw-body)',
      color: isDark ? 'var(--ink)' : 'var(--body-on-light)',
      background: isDark ? 'var(--canvas)' : 'var(--canvas-light)',
      border: `1px solid ${isDark ? 'var(--hairline)' : 'var(--hairline-on-light)'}`,
      borderRadius: 'var(--rounded-sm)',
      height: '48px',
      padding: '0 var(--space-xs)',
      width: '100%',
      boxSizing: 'border-box',
      outline: 'none',
      opacity: disabled ? 0.4 : 1,
      cursor: disabled ? 'not-allowed' : 'text'
    }
  });
}
Object.assign(__ds_scope, { TextInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextInput.jsx", error: String((e && e.message) || e) }); }

// components/hero/HeroBand.jsx
try { (() => {
function HeroBand({
  imageSrc,
  imageAlt = '',
  label,
  headline,
  subhead,
  primaryCta,
  secondaryCta,
  onPrimary,
  onSecondary
}) {
  return React.createElement('div', {
    style: {
      position: 'relative',
      width: '100%',
      minHeight: '600px',
      background: 'var(--canvas)',
      overflow: 'hidden',
      fontFamily: 'var(--font-sans)',
      display: 'flex',
      alignItems: 'flex-end'
    }
  },
  // Photo fill
  imageSrc ? React.createElement('img', {
    src: imageSrc,
    alt: imageAlt,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : React.createElement('div', {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(135deg, #222 0%, #111 100%)'
    }
  }),
  // Gradient scrim
  React.createElement('div', {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)'
    }
  }),
  // Content
  React.createElement('div', {
    style: {
      position: 'relative',
      padding: 'var(--space-xxl) var(--space-xl)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-sm)',
      maxWidth: '900px'
    }
  }, label && React.createElement('div', {
    style: {
      fontSize: 'var(--fs-caption-upper)',
      fontWeight: 'var(--fw-semi)',
      letterSpacing: 'var(--ls-caption-upper)',
      textTransform: 'uppercase',
      color: 'var(--muted)',
      lineHeight: 'var(--lh-caption)'
    }
  }, label), headline && React.createElement('h1', {
    style: {
      margin: 0,
      fontSize: 'var(--fs-display-mega)',
      fontWeight: 'var(--fw-display)',
      letterSpacing: 'var(--ls-display-mega)',
      lineHeight: 'var(--lh-display-mega)',
      color: 'var(--ink)'
    }
  }, headline), subhead && React.createElement('p', {
    style: {
      margin: 0,
      fontSize: 'var(--fs-body-md)',
      fontWeight: 'var(--fw-body)',
      color: 'var(--body)',
      lineHeight: 'var(--lh-body)'
    }
  }, subhead), (primaryCta || secondaryCta) && React.createElement('div', {
    style: {
      display: 'flex',
      gap: 'var(--space-xs)',
      marginTop: 'var(--space-xs)',
      flexWrap: 'wrap'
    }
  }, primaryCta && React.createElement('button', {
    onClick: onPrimary,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-button)',
      fontWeight: 'var(--fw-strong)',
      letterSpacing: 'var(--ls-button)',
      textTransform: 'uppercase',
      height: '48px',
      padding: '0 32px',
      borderRadius: 'var(--rounded-none)',
      border: 'none',
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      cursor: 'pointer'
    }
  }, primaryCta), secondaryCta && React.createElement('button', {
    onClick: onSecondary,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-button)',
      fontWeight: 'var(--fw-strong)',
      letterSpacing: 'var(--ls-button)',
      textTransform: 'uppercase',
      height: '48px',
      padding: '0 32px',
      borderRadius: 'var(--rounded-none)',
      border: '1px solid var(--ink)',
      background: 'transparent',
      color: 'var(--ink)',
      cursor: 'pointer'
    }
  }, secondaryCta))));
}
Object.assign(__ds_scope, { HeroBand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/hero/HeroBand.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TopNav.jsx
try { (() => {
function TopNav({
  variant = 'dark',
  items = ['Models', 'F1', 'Lifestyle', 'Owners', 'Preowned'],
  brandName = 'OfficeJok'
}) {
  const isDark = variant === 'dark';
  const bg = isDark ? 'var(--canvas)' : 'var(--canvas-light)';
  const textColor = isDark ? 'var(--ink)' : 'var(--body-on-light)';
  const borderColor = isDark ? 'var(--hairline)' : 'var(--hairline-on-light)';
  return React.createElement('nav', {
    style: {
      background: bg,
      borderBottom: `1px solid ${borderColor}`,
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      padding: '0 var(--space-xl)',
      gap: 'var(--space-xl)',
      fontFamily: 'var(--font-sans)',
      width: '100%',
      boxSizing: 'border-box'
    }
  },
  // Brand mark
  React.createElement('div', {
    style: {
      fontWeight: 'var(--fw-strong)',
      fontSize: '15px',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: 'var(--primary)',
      flexShrink: 0,
      userSelect: 'none'
    }
  }, brandName),
  // Nav items
  React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-md)',
      flex: 1,
      justifyContent: 'center'
    }
  }, ...items.map(item => React.createElement('a', {
    key: item,
    href: '#',
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-nav)',
      fontWeight: 'var(--fw-semi)',
      letterSpacing: 'var(--ls-nav)',
      textTransform: 'uppercase',
      color: textColor,
      textDecoration: 'none',
      lineHeight: 'var(--lh-nav)',
      padding: '0 4px'
    }
  }, item))),
  // Utilities
  React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-xs)',
      flexShrink: 0
    }
  }, React.createElement('span', {
    style: {
      fontSize: 'var(--fs-nav)',
      fontWeight: 'var(--fw-semi)',
      letterSpacing: 'var(--ls-nav)',
      textTransform: 'uppercase',
      color: textColor,
      cursor: 'pointer'
    }
  }, 'EN'), React.createElement('div', {
    style: {
      width: '1px',
      height: '16px',
      background: borderColor
    }
  }), React.createElement('span', {
    style: {
      fontSize: '20px',
      cursor: 'pointer',
      color: textColor
    }
  }, '☰')));
}
Object.assign(__ds_scope, { TopNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TopNav.jsx", error: String((e && e.message) || e) }); }

// components/spec/SpecCell.jsx
try { (() => {
function SpecCell({
  value,
  unit,
  label,
  variant = 'spec'
}) {
  const numColor = variant === 'race' ? 'var(--primary)' : 'var(--ink)';
  return React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 'var(--space-xxs)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '8px'
    }
  }, React.createElement('span', {
    style: {
      fontSize: 'var(--fs-number)',
      fontWeight: 'var(--fw-strong)',
      letterSpacing: 'var(--ls-number)',
      lineHeight: 1,
      color: numColor
    }
  }, value), unit && React.createElement('span', {
    style: {
      fontSize: 'var(--fs-display-md)',
      fontWeight: 'var(--fw-display)',
      color: 'var(--muted)',
      letterSpacing: 'var(--ls-display-md)'
    }
  }, unit)), label && React.createElement('div', {
    style: {
      fontSize: 'var(--fs-caption-upper)',
      fontWeight: 'var(--fw-semi)',
      letterSpacing: 'var(--ls-caption-upper)',
      textTransform: 'uppercase',
      color: 'var(--muted)',
      lineHeight: 'var(--lh-caption)'
    }
  }, label));
}
Object.assign(__ds_scope, { SpecCell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/spec/SpecCell.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.FeatureCard = __ds_scope.FeatureCard;

__ds_ns.LiveryBand = __ds_scope.LiveryBand;

__ds_ns.CTABand = __ds_scope.CTABand;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.TextInput = __ds_scope.TextInput;

__ds_ns.HeroBand = __ds_scope.HeroBand;

__ds_ns.TopNav = __ds_scope.TopNav;

__ds_ns.SpecCell = __ds_scope.SpecCell;

})();

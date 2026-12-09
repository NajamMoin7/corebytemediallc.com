import { cn } from '@/lib/utils';

/**
 * Accepted card brand marks — Visa, Mastercard, American Express, Discover.
 *
 * Card-brand compliance requires the accepted brands to be displayed on the
 * website. Marks are inline SVG on a white tile, so they need no external
 * assets and stay legible on the dark theme.
 */
export const CARD_BRANDS = ['Visa', 'Mastercard', 'American Express', 'Discover'];

export default function CardBrandLogos({ className = '', size = 'md', label = true }) {
  const tile = size === 'sm' ? 'h-6 w-10' : 'h-8 w-[3.25rem]';

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {label && <span className="sr-only">We accept: {CARD_BRANDS.join(', ')}</span>}
      <ul className="flex flex-wrap items-center gap-2" aria-hidden={label ? 'true' : undefined}>
        <Tile className={tile} title="Visa">
          <VisaMark />
        </Tile>
        <Tile className={tile} title="Mastercard">
          <MastercardMark />
        </Tile>
        <Tile className={tile} title="American Express" bg="#1F72CD">
          <AmexMark />
        </Tile>
        <Tile className={tile} title="Discover">
          <DiscoverMark />
        </Tile>
      </ul>
    </div>
  );
}

function Tile({ children, className, title, bg = '#FFFFFF' }) {
  return (
    <li
      title={title}
      className={cn(
        'flex items-center justify-center overflow-hidden rounded-[5px] border border-black/10 shadow-sm',
        className,
      )}
      style={{ backgroundColor: bg }}
    >
      {children}
    </li>
  );
}

function VisaMark() {
  return (
    <svg viewBox="0 0 48 16" className="h-[55%] w-[78%]" role="img" aria-label="Visa">
      <text
        x="24"
        y="13.5"
        textAnchor="middle"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
        fontSize="16"
        fontStyle="italic"
        fontWeight="900"
        fill="#1A1F71"
        letterSpacing="0.5"
      >
        VISA
      </text>
    </svg>
  );
}

function MastercardMark() {
  return (
    <svg viewBox="0 0 40 24" className="h-[70%] w-[70%]" role="img" aria-label="Mastercard">
      <circle cx="14" cy="12" r="10" fill="#EB001B" />
      <circle cx="26" cy="12" r="10" fill="#F79E1B" />
      <path d="M20 4a10 10 0 0 1 0 16a10 10 0 0 1 0-16z" fill="#FF5F00" />
    </svg>
  );
}

function AmexMark() {
  return (
    <svg viewBox="0 0 48 20" className="h-[60%] w-[82%]" role="img" aria-label="American Express">
      <text
        x="24"
        y="9"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="8.5"
        fontWeight="700"
        fill="#FFFFFF"
        letterSpacing="0.4"
      >
        AMERICAN
      </text>
      <text
        x="24"
        y="18.5"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="8.5"
        fontWeight="700"
        fill="#FFFFFF"
        letterSpacing="0.4"
      >
        EXPRESS
      </text>
    </svg>
  );
}

function DiscoverMark() {
  return (
    <svg viewBox="0 0 60 16" className="h-[50%] w-[86%]" role="img" aria-label="Discover">
      <text
        x="0"
        y="12.5"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="12"
        fontWeight="700"
        fill="#231F20"
        letterSpacing="0.2"
      >
        DISC
      </text>
      <circle cx="37.5" cy="8.3" r="5" fill="#F48120" />
      <text
        x="43"
        y="12.5"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="12"
        fontWeight="700"
        fill="#231F20"
        letterSpacing="0.2"
      >
        VER
      </text>
    </svg>
  );
}

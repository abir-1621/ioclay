import { getTranslations } from 'next-intl/server';
import { ButtonLink } from '@/components/ui/Button';
import { routes } from '@/lib/nav';
import { ClayCanvas } from './ClayCanvas';
import { WORDS, toBits, type Word } from './clay-shader';

/** Static poster of the bit grid ("io" in ASCII). Visible until (and unless) the WebGL visual starts. */
function BitPoster() {
  const rows = WORDS.io.map((byte) => toBits(byte).split(''));
  return (
    <svg
      viewBox="0 0 400 170"
      aria-hidden="true"
      className="h-auto w-full max-w-[560px] opacity-90"
      fill="none"
      strokeLinecap="round"
    >
      {rows.map((bits, r) =>
        bits.map((b, c) => {
          const x = 25 + c * 50;
          const y = 45 + r * 82;
          return b === '1' ? (
            <g key={`${r}-${c}`} stroke="var(--cobalt-500)" strokeWidth="14">
              <path d={`M${x} ${y - 26} V${y + 26}`} />
              <path d={`M${x} ${y - 26} L${x - 11} ${y - 16}`} strokeWidth="11" />
            </g>
          ) : (
            <ellipse key={`${r}-${c}`} cx={x} cy={y} rx="12" ry="25" stroke="var(--stone-500)" strokeWidth="13" />
          );
        }),
      )}
    </svg>
  );
}

export async function HomeHero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });
  const decode = Object.fromEntries(
    (Object.keys(WORDS) as Word[]).map((w) => [
      w,
      t('home.hero.decode', { bits: WORDS[w].map(toBits).join(' '), word: w }),
    ]),
  ) as Record<Word, string>;

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="bg-dots absolute inset-0 -z-20 [mask-image:radial-gradient(70%_70%_at_70%_50%,black,transparent)]"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex h-[40svh] items-center justify-center px-10 lg:inset-y-0 lg:h-auto lg:justify-end lg:pe-[6vw] rtl:lg:justify-start rtl:lg:ps-[6vw]">
        <BitPoster />
      </div>
      <ClayCanvas decode={decode} labels={{ pause: t('common.pauseMotion'), play: t('common.playMotion') }} />
      <div className="container-page flex min-h-[calc(100svh-var(--header-h))] flex-col justify-end pb-20 pt-[38svh] lg:justify-center lg:py-28">
        <div className="max-w-xl lg:max-w-[38rem]">
          <p className="eyebrow mb-5">{t('home.hero.eyebrow')}</p>
          <h1 id="hero-title" className="text-5xl">
            {t('home.hero.title')}
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg text-muted">{t('home.hero.lede')}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={routes.contact} icon="arrowRight">
              {t('common.startProject')}
            </ButtonLink>
            <ButtonLink href={routes.startups} variant="secondary">
              {t('common.forStartups')}
            </ButtonLink>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-bg to-transparent lg:hidden"
      />
    </section>
  );
}

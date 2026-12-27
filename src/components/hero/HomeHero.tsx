import { getTranslations } from 'next-intl/server';
import { Icon } from '@/components/ui/Icon';

export async function HomeHero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'landing' });
  return (
    <section className="hero measure" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          {t('title')}
          <span className="stop">{t('end')}</span>
        </h1>
        <p>{t('intro')}</p>
        <div className="hero-actions">
          <a className="action filled" href="#services">
            {t('explore')}
            <Icon name="arrowDown" size={21} />
          </a>
          <a className="action plain" href="#contact">
            {t('talk')}
            <Icon name="upRight" size={20} />
          </a>
        </div>
      </div>
      <div className="sculpture">
        {/* Pre-encoded alpha WebP variants preserve the grounding shadows on both themes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          width="1402"
          height="1122"
          fetchPriority="high"
          src="/brand/binary-clay.webp"
          srcSet="/brand/binary-clay-small.webp 700w, /brand/binary-clay.webp 1402w"
          sizes="(max-width: 760px) 85vw, (max-width: 1500px) 46vw, 700px"
          alt={t('image')}
        />
      </div>
    </section>
  );
}

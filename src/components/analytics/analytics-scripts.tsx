import Script from 'next/script';
import type { SiteSettings } from '@/types/database';

export function AnalyticsScripts({ settings }: { settings: SiteSettings }) {
  const gaId = settings.ga_measurement_id?.trim() || process.env.NEXT_PUBLIC_GA_ID?.trim();
  const gtmId = settings.gtm_container_id?.trim() || process.env.NEXT_PUBLIC_GTM_ID?.trim();
  const clarityId = settings.clarity_project_id?.trim() || process.env.NEXT_PUBLIC_CLARITY_ID?.trim();

  if (!gaId && !gtmId && !clarityId) {
    return null;
  }

  return (
    <>
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId.replace(/[^a-zA-Z0-9_-]/g, '')}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {gtmId ? (
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId.replace(/[^a-zA-Z0-9_-]/g, '')}');
          `}
        </Script>
      ) : null}

      {clarityId ? (
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarityId.replace(/[^a-zA-Z0-9_-]/g, '')}");
          `}
        </Script>
      ) : null}
    </>
  );
}

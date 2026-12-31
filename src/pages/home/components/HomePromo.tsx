import LocaleLink from "$components/LocaleLink";
import { useT, homeStrings } from "$functions/i18n.ts";
import "./HomePromo.scss";

function HomePromo() {
  const s = useT(homeStrings);
  return (
    <LocaleLink to={"/owee"} className="home_promo_link">
      <div className="home_promo">
        <span className="home_promo_date">{s.promoDate}</span>
        <div className="home_promo_text">
          <p className="home_promo_title">{s.promoTitle}</p>
          <p className="home_promo_sub">{s.promoSub}</p>
        </div>
        <span className="home_promo_cta" aria-hidden="true">
          <svg
            className="home_promo_arrow"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z" />
          </svg>
        </span>
      </div>
    </LocaleLink>
  );
}

export default HomePromo;

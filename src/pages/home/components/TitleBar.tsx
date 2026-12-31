import LocaleLink from "$components/LocaleLink";
import { useT, homeStrings } from "$functions/i18n.ts";
import "./TitleBar.scss";
import D from "../../../images/groteD.svg?react";
import Sneeuw from "../../../images/home/zand.svg?react"; //zomerthema: zand, winterthema: blad
import titlebar from "$images/home/titlebar.webp";
import { SEASON_THEME_ENABLED } from "../season";

function TitleBar() {
  const s = useT(homeStrings);
  return (
    <div id="home_title_container">
      <div id="home_title_left">
        {SEASON_THEME_ENABLED && (
          <div className="sneeuw_wrapper">
            {/* winter */}
            {/* <Sneeuw className="sneeuw_bar sneeuw_bar--left" />
            <Sneeuw className="sneeuw_bar sneeuw_bar--center" />
            <Sneeuw className="sneeuw_bar sneeuw_bar--right" /> */}
            {/* zomer */}
            <Sneeuw className="sneeuw_bar sneeuw_bar--full" />
          </div>
        )}
      </div>
      <div id="home_title_right">
        <img id="home_title_background" src={titlebar} alt="" />
      </div>
      <div id="home_title_right_over">
        <div id="home_title_right_pos">
          <h1 id="home_title_right_text">
            {s.titleLine1} <br />
            {s.titleLine2}
          </h1>
          <LocaleLink to="/word_lid">
            <button id="home_title_right_button">{s.titleCta}</button>
          </LocaleLink>
          <D id="home_title_d"></D>
        </div>
      </div>
    </div>
  );
}

export default TitleBar;

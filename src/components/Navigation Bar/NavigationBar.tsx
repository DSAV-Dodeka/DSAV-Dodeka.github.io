import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import LocaleLink from "$components/LocaleLink";
import Item from "./Item";
import Dropdown from "./Dropdown";
import MobileDropdown from "./MobileDropdown";
import disableScroll from "disable-scroll";
import wedstrijdTextNl from "../../content/Wedstrijden.json";
import wedstrijdTextEn from "../../content/Wedstrijden.en.json";
import { useSessionInfo } from "$functions/query.ts";
import { stripLocale, useT, useContent, navStrings } from "$functions/i18n.ts";
import "./NavigationBar.scss";
import "./animation.css";
import logo from "$images/logo.png";
import dodeka from "$images/dodeka.png";
import LoginIndicator from "../LoginIndicator/LoginIndicator";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";

// Client-only component that renders the Leden menu when the user is a member.
// useSessionInfo (react-query) cannot run during SSR since QueryClientProvider
// is only mounted on the client.
function MemberDropdown() {
  const { data: session } = useSessionInfo();
  const nav = useT(navStrings);
  const isMember = session?.user.permissions.includes("member") ?? false;
  if (!isMember) return null;
  return (
    <Dropdown
      name={nav.leden}
      path="/leden"
      items={[
        { name: nav.verjaardagen, path: "/verjaardagen" },
        { name: nav.hordes, path: "/hordes" },
      ]}
    />
  );
}

function MemberMobileDropdown({ onClick }: { onClick: () => void }) {
  const { data: session } = useSessionInfo();
  const nav = useT(navStrings);
  const isMember = session?.user.permissions.includes("member") ?? false;
  if (!isMember) return null;
  return (
    <MobileDropdown
      name={nav.leden}
      path="/leden"
      items={[
        { name: nav.ledenpagina, path: "" },
        { name: nav.verjaardagen, path: "/verjaardagen" },
        { name: nav.hordes, path: "/hordes" },
      ]}
      onClick={onClick}
    />
  );
}

function MobileNieuws({ onClick }: { onClick: () => void }) {
  const { data: session } = useSessionInfo();
  const nav = useT(navStrings);
  const isMember = session?.user.permissions.includes("member") ?? false;
  if (isMember) {
    return (
      <MobileDropdown
        name={nav.nieuws}
        path="/nieuws"
        items={[
          { name: nav.nieuwsItself, path: "" },
          { name: nav.spike, path: "/spike" },
        ]}
        onClick={onClick}
      />
    );
  }
  return <Item name={nav.nieuws} path="/nieuws" onClick={onClick} />;
}

// useEffect to gate rendering: QueryClientProvider is absent during SSR/prerender,
// so components using React Query hooks must not render server-side.
function ClientOnly({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => { setIsClient(true); }, []);
  if (!isClient) return null;
  return <>{children}</>;
}

function NavigationBar() {
  const [active, setActive] = useState(false);
  const location = stripLocale(useLocation().pathname);
  const nav = useT(navStrings);
  const wedstrijdText = useContent(wedstrijdTextNl, wedstrijdTextEn);

  const toggleActive = () => {
    const next = !active;
    setActive(next);
    if (next) {
      disableScroll.on();
    } else {
      disableScroll.off();
    }
  };

  const closeMenu = () => {
    setActive(false);
    disableScroll.off();
  };

  return (
    <div id="navBar">
      <nav id="navPc">
        <LocaleLink to="/">
          <img
            id="navLogo"
            className={location === "/" ? "hidden" : ""}
            src={logo}
            alt=""
          />
        </LocaleLink>
        <img
          id="home_logo"
          className={location === "/" ? "" : "hidden"}
          src={logo}
          alt=""
        />
        <div id="navItems">
          <Item name={nav.home} path="/" />
          {/* <Item name={nav.owee} path="/owee" /> */}
          <Dropdown
            name={nav.nieuws}
            path="/nieuws"
            items={[{ name: nav.spike, path: "/spike", protected: true }]}
          />
          <Dropdown
            name={nav.vereniging}
            path="/vereniging"
            items={[
              { name: nav.bestuur, path: "/bestuur" },
              { name: nav.commissies, path: "/commissies" },
              { name: nav.gezelligheid, path: "/gezelligheid" },
              { name: nav.eregalerij, path: "/eregalerij" },
              { name: nav.arnold, path: "/arnold" },
              { name: nav.old, path: "/old" },
              { name: nav.reglementen, path: "/reglementen" },
            ]}
          />
          <Dropdown
            name={nav.trainingen}
            path="/trainingen"
            items={[
              { name: nav.trainers, path: "/trainers" },
              { name: nav.trainersGezocht, path: "/gezocht" },
              { name: nav.sprint, path: "/sprint_tijden" },
            ]}
          />
          <Dropdown
            name={nav.wedstrijden}
            path="/wedstrijden"
            items={[
              { name: nav.hoogtepunten, path: "/hoogtepunten" },
              { name: nav.records, path: "/records" },
            ].concat(
              wedstrijdText.wedstrijden
                .filter((wedstrijd) => wedstrijd.path !== "")
                .map((wedstrijd) => ({
                  name: wedstrijd.naam,
                  path: wedstrijd.path,
                })),
            )}
          />
          <Item name={nav.wordLid} path="/word_lid" />
          <Dropdown
            name={nav.contact}
            path="/contact"
            items={[
              { name: nav.samenwerking, path: "/sponsors" },
              { name: nav.vcp, path: "/vcp" },
              { name: nav.donateurs, path: "/donateurs" },
            ]}
          />
          <ClientOnly>
            <MemberDropdown />
          </ClientOnly>
        </div>
        <LanguageSwitcher />
        <LoginIndicator />
      </nav>
      <nav id="navMobile">
        <div id="navMobileBar">
          <div className="hamburgerIcon" onClick={toggleActive}>
            <div
              className={"hamburgerStreepje" + (active ? " hamburgerTop" : "")}
            ></div>
            <div
              className={
                "hamburgerStreepje" + (active ? " hamburgerMiddle" : "")
              }
            ></div>
            <div
              className={
                "hamburgerStreepje" + (active ? " hamburgerBottom" : "")
              }
            ></div>
          </div>
          <img id="navMobileLogo" src={dodeka} alt="" />
          <div className="mobileLogin">
            <LanguageSwitcher />
            <LoginIndicator />
          </div>
        </div>
        <div id="navMobileContainer" className={active ? "" : " inactive"}>
          <div className={active ? "" : "inactive"}>
            <Item name={nav.home} path="/" onClick={closeMenu} />
            {/* <Item name={nav.owee} path="/owee" onClick={closeMenu} /> */}
            <ClientOnly>
              <MobileNieuws onClick={closeMenu} />
            </ClientOnly>
            <MobileDropdown
              name={nav.vereniging}
              path="/vereniging"
              items={[
                { name: nav.verenigingInfo, path: "" },
                { name: nav.bestuur, path: "/bestuur" },
                { name: nav.commissies, path: "/commissies" },
                { name: nav.gezelligheid, path: "/gezelligheid" },
                { name: nav.eregalerij, path: "/eregalerij" },
                { name: nav.arnold, path: "/arnold" },
                { name: nav.old, path: "/old" },
                { name: nav.reglementen, path: "/reglementen" },
              ]}
              onClick={closeMenu}
            />
            <MobileDropdown
              name={nav.trainingen}
              path="/trainingen"
              items={[
                { name: nav.trainingenItself, path: "" },
                { name: nav.trainers, path: "/trainers" },
                { name: nav.trainersGezocht, path: "/gezocht" },
                { name: nav.sprint, path: "/sprint_tijden" },
              ]}
              onClick={closeMenu}
            />
            <MobileDropdown
              name={nav.wedstrijden}
              path="/wedstrijden"
              items={[
                { name: nav.eigenWedstrijden, path: "" },
                { name: nav.hoogtepunten, path: "/hoogtepunten" },
                { name: nav.records, path: "/records" },
              ].concat(
                wedstrijdText.wedstrijden
                  .filter((wedstrijd) => wedstrijd.path !== "")
                  .map((wedstrijd) => ({
                    name: wedstrijd.naam,
                    path: wedstrijd.path,
                  })),
              )}
              onClick={closeMenu}
            />
            <Item
              name={nav.wordLid}
              path="/word_lid"
              onClick={closeMenu}
            />
            <MobileDropdown
              name={nav.contact}
              path="/contact"
              items={[
                { name: nav.contactinfo, path: "" },
                { name: nav.samenwerking, path: "/sponsors" },
                { name: nav.vcp, path: "/vcp" },
                { name: nav.donateurs, path: "/donateurs" },
              ]}
              onClick={closeMenu}
            />
            <ClientOnly>
              <MemberMobileDropdown onClick={closeMenu} />
            </ClientOnly>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default NavigationBar;

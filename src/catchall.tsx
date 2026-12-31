import { useSessionInfo } from "$functions/query.ts";
import { useT, notFoundStrings } from "$functions/i18n.ts";
import LocaleLink from "$components/LocaleLink";
import Game from "./pages/leden/game/Game";
import "./catchall.css";

export default function Component() {
  const { data: session } = useSessionInfo();
  const strings = useT(notFoundStrings);

  return (
    <>
      <div className="notfound-container">
        <h1 className="notfound-title">404</h1>
        <h2 className="notfound-subtitle">{strings.subtitle}</h2>
        <p className="notfound-message">{strings.message}</p>
        <LocaleLink to="/" className="notfound-link">
          {strings.home}
        </LocaleLink>
      </div>
      {session && <Game />}
    </>
  );
}

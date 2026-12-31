import { useLocation } from "react-router";
import LocaleLink from "$components/LocaleLink";
import { stripLocale } from "$functions/i18n.ts";
import "./Item.scss";

function Item(props: { name: string; path: string; onClick?: () => void }) {
  const location = stripLocale(useLocation().pathname);

  return (
    <div id="navItem" onClick={props.onClick}>
      <LocaleLink
        to={props.path}
        className={
          "itemNav" +
          (props.path in ["/vereniging", "/contact"]
            ? location.includes(props.path)
              ? " navItemActive"
              : " navItemNormal"
            : location === props.path
              ? " navItemActive"
              : " navItemNormal")
        }
      >
        {props.name}
      </LocaleLink>
    </div>
  );
}

export default Item;

import { Link, type LinkProps } from "react-router";
import { useLocale, withLocale } from "$functions/i18n.ts";

export default function LocaleLink(props: LinkProps) {
  const locale = useLocale();
  const { to, ...rest } = props;
  if (typeof to === "string" && to.startsWith("/")) {
    return <Link to={withLocale(to, locale)} {...rest} />;
  }
  return <Link to={to} {...rest} />;
}

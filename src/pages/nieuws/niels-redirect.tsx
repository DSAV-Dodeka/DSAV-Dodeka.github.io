import { Navigate } from "react-router";
import { useLocale, withLocale } from "$functions/i18n.ts";

export default function NielsRedirect() {
  const locale = useLocale();
  return <Navigate to={withLocale("/nieuws", locale)} replace />;
}

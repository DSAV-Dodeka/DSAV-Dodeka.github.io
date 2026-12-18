import { useEffect, useState, type ReactNode } from "react";
import { buildMail, DEFAULT_MAIL_DOMAIN, maskedMail, splitMailTokens } from "$functions/mail";

interface MailLinkProps {
  /** Part before the @, e.g. "bestuur". */
  user: string;
  /** Part after the @. Defaults to dsavdodeka.nl. */
  domain?: string | undefined;
  /** Custom label (e.g. a button text). Defaults to the address itself. */
  children?: ReactNode;
  className?: string | undefined;
  id?: string | undefined;
  newTab?: boolean | undefined;
}

/**
 * Renders a mailto link that only exists after hydration. The prerendered
 * HTML shows "user [at] domain" without a link, so scrapers find nothing.
 */
function MailLink({ user, domain = DEFAULT_MAIL_DOMAIN, children, className, id, newTab }: MailLinkProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <a className={className} id={id}>
        {children ?? maskedMail(user, domain)}
      </a>
    );
  }

  const address = buildMail(user, domain);
  return (
    <a
      href={`mailto:${address}`}
      className={className}
      id={id}
      {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children ?? address}
    </a>
  );
}

/** Renders content text, turning `[mail:user]` / `[mail:user|domain]` into MailLinks. */
export function MailText({ text }: { text: string }) {
  return (
    <>
      {splitMailTokens(text).map((part, i) =>
        typeof part === "string" ? part : <MailLink key={i} user={part.user} domain={part.domain} />,
      )}
    </>
  );
}

export default MailLink;

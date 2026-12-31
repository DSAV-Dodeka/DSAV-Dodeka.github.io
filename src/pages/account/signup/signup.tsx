import { useState, useRef } from "react";
import { useSearchParams } from "react-router";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { SignupFlow } from "$functions/flows/signup.ts";
import {
  getSessionInfo,
  getToken,
  lookupRegistration,
  renewSignup,
  RegistrationNotFoundError,
} from "$functions/backend.ts";
import type { RegistrationStatus } from "$functions/backend.ts";
import { useRegistrationStatus } from "$functions/query.ts";
import { useT, signupStrings, useLocaleNavigate } from "$functions/i18n.ts";
import PageTitle from "$components/PageTitle.tsx";
import "./signup.css";

// --- Phase types ---

type SignupPhase =
  | { type: "lookup" }
  | { type: "loading" }
  | { type: "not-found" }
  | { type: "error"; message: string }
  | { type: "not-accepted"; email: string }
  | { type: "creating-signup"; email: string; failed: boolean }
  | { type: "verifying"; email: string }
  | { type: "form"; email: string; emailVerified: boolean; expired: boolean }
  | { type: "complete" };

// --- Controller hook ---

function useSignupController(s: typeof signupStrings.nl) {
  const navigate = useLocaleNavigate();
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const registrationId = searchParams.get("registration_id");
  const codeFromUrl = searchParams.get("code");

  const signupFlow = useRef(new SignupFlow());
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [complete, setComplete] = useState(false);
  const [verificationCode, setVerificationCode] = useState(codeFromUrl ?? "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookupCode, setLookupCode] = useState("");

  // 1. Registration status
  const regQuery = useRegistrationStatus(registrationId);
  const reg = regQuery.data;

  // 2. Auto-renew: create fresh Faroe signup when accepted but no signup_token
  const needsRenewal =
    !!registrationId && !!reg && reg.accepted && !reg.signup_token;
  const autoRenew = useQuery({
    queryKey: ["auto-renew-signup", registrationId],
    queryFn: async () => {
      const result = await renewSignup(registrationId!);
      queryClient.setQueryData(
        ["registration-status", registrationId],
        (old: RegistrationStatus | undefined) =>
          old ? { ...old, signup_token: result.signup_token } : old,
      );
      return result;
    },
    enabled: needsRenewal,
    retry: false,
    staleTime: Infinity,
  });

  // 3. Auto-verify: fires once when signup_token + URL code both exist
  const autoVerifyKey = [
    "auto-verify-email",
    registrationId,
    codeFromUrl,
  ] as const;
  const autoVerify = useQuery<{ verified: boolean; expired: boolean }>({
    queryKey: autoVerifyKey,
    queryFn: async () => {
      const result = await signupFlow.current.verifyEmail(
        reg!.signup_token!,
        codeFromUrl!,
      );
      if (result.ok) return { verified: true, expired: false };
      if (result.error === "invalid_signup_token" && registrationId) {
        try {
          const renewed = await renewSignup(registrationId);
          queryClient.setQueryData(
            ["registration-status", registrationId],
            (old: RegistrationStatus | undefined) =>
              old ? { ...old, signup_token: renewed.signup_token } : old,
          );
          return { verified: false, expired: true };
        } catch {
          throw new Error(s.couldNotResend);
        }
      }
      throw new Error(result.error);
    },
    enabled: !!reg?.signup_token && !!codeFromUrl,
    retry: false,
    staleTime: Infinity,
  });

  const emailVerified = autoVerify.data?.verified ?? false;
  const expired = autoVerify.data?.expired ?? false;

  // --- Phase ---
  let phase: SignupPhase;
  if (complete) {
    phase = { type: "complete" };
  } else if (!registrationId) {
    phase = { type: "lookup" };
  } else if (regQuery.isLoading) {
    phase = { type: "loading" };
  } else if (regQuery.error) {
    if (regQuery.error instanceof RegistrationNotFoundError) {
      phase = { type: "not-found" };
    } else {
      phase = { type: "error", message: regQuery.error.message };
    }
  } else if (!reg) {
    phase = { type: "not-found" };
  } else if (!reg.accepted) {
    phase = { type: "not-accepted", email: reg.email };
  } else if (!reg.signup_token) {
    phase = {
      type: "creating-signup",
      email: reg.email,
      failed: !!autoRenew.error,
    };
  } else if (autoVerify.isFetching) {
    phase = { type: "verifying", email: reg.email };
  } else {
    phase = { type: "form", email: reg.email, emailVerified, expired };
  }

  const displayStatus =
    status || autoRenew.error?.message || autoVerify.error?.message || "";

  // --- Actions ---

  const handleLookup = async () => {
    if (!lookupEmail || !lookupCode) {
      setStatus(s.fillBoth);
      return;
    }
    setLoading(true);
    setStatus("");
    try {
      const result = await lookupRegistration(lookupEmail, lookupCode);
      if (result.found && result.registration_id) {
        setVerificationCode(lookupCode);
        setSearchParams({
          registration_id: result.registration_id,
          code: lookupCode,
        });
      } else {
        setStatus(s.notFoundMatch);
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteSignup = async () => {
    if (!reg?.signup_token) {
      setStatus(s.noSignupToken);
      return;
    }
    if (password !== confirmPassword) {
      setStatus(s.passwordsMismatch);
      return;
    }
    if (password.length < 10) {
      setStatus(s.passwordTooShort);
      return;
    }

    setLoading(true);
    setStatus("");
    try {
      const result = await signupFlow.current.tryComplete(
        reg.signup_token,
        verificationCode,
        password,
      );

      if (!result.ok) {
        if (result.error === "invalid_signup_token" && registrationId) {
          try {
            const renewed = await renewSignup(registrationId);
            queryClient.setQueryData(
              ["registration-status", registrationId],
              (old: RegistrationStatus | undefined) =>
                old ? { ...old, signup_token: renewed.signup_token } : old,
            );
            queryClient.setQueryData(autoVerifyKey, {
              verified: false,
              expired: true,
            });
            setVerificationCode("");
            signupFlow.current = new SignupFlow();
          } catch {
            setStatus(s.couldNotResend);
          }
          return;
        }
        setStatus(result.error);
        return;
      }

      await queryClient.invalidateQueries({ queryKey: ["session"] });
      await getSessionInfo();
      setComplete(true);
      setStatus("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  const handleLoadCode = async () => {
    if (!reg?.email) return;
    setLoading(true);
    setStatus("");
    try {
      const result = await getToken("signup_verification", reg.email);
      if (result?.found) {
        setVerificationCode(result.code);
        setStatus(s.codeLoaded);
      } else {
        setStatus(s.noCodeFound);
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  return {
    phase,
    loading,
    status: displayStatus,
    navigate,
    lookupEmail,
    setLookupEmail,
    lookupCode,
    setLookupCode,
    handleLookup,
    verificationCode,
    setVerificationCode,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    handleCompleteSignup,
    handleLoadCode,
    retryRenewal: () => autoRenew.refetch(),
    retryStatus: () => regQuery.refetch(),
  };
}

// --- Component ---

export default function Signup() {
  const s = useT(signupStrings);
  const ctrl = useSignupController(s);

  switch (ctrl.phase.type) {
    case "lookup":
      return (
        <div className="signup-container">
          <PageTitle title={s.pageTitle} />
          <div className="signup-card">
            <h1>{s.heading}</h1>
            <p className="signup-intro">{s.intro}</p>
            <form
              className="signup-form"
              onSubmit={(e) => {
                e.preventDefault();
                ctrl.handleLookup();
              }}
            >
              <div className="signup-field">
                <label htmlFor="lookupEmail">{s.emailLabel}</label>
                <input
                  id="lookupEmail"
                  type="email"
                  value={ctrl.lookupEmail}
                  onChange={(e) => ctrl.setLookupEmail(e.target.value)}
                  placeholder={s.emailPlaceholder}
                  required
                  disabled={ctrl.loading}
                />
              </div>
              <div className="signup-field">
                <label htmlFor="lookupCode">{s.codeLabel}</label>
                <input
                  id="lookupCode"
                  type="text"
                  value={ctrl.lookupCode}
                  onChange={(e) => ctrl.setLookupCode(e.target.value)}
                  placeholder={s.codePlaceholder}
                  required
                  disabled={ctrl.loading}
                />
                <small>{s.codeHint}</small>
              </div>
              <button
                type="submit"
                className="signup-btn signup-btn-primary"
                disabled={ctrl.loading}
              >
                {ctrl.loading ? s.searching : s.continue}
              </button>
            </form>
            {ctrl.status && (
              <div className="signup-status error">{ctrl.status}</div>
            )}
            <div className="signup-note">
              <strong>{s.noCodeReceived}</strong>{s.contactBoardVia}
              <a href="mailto:bestuur@dsavdodeka.nl">bestuur@dsavdodeka.nl</a>
            </div>
          </div>
        </div>
      );

    case "loading":
      return (
        <div className="signup-container">
          <PageTitle title={s.pageTitle} />
          <div className="signup-card">
            <h1>{s.loading}</h1>
            <p className="signup-intro">{s.statusLoading}</p>
          </div>
        </div>
      );

    case "not-found":
      return (
        <div className="signup-container">
          <PageTitle title={s.pageTitle} />
          <div className="signup-card">
            <h1>{s.invalidLinkHeading}</h1>
            <div className="signup-error">
              <p>
                <strong>{s.invalidLinkIntro}</strong>
              </p>
              <p>
                {s.invalidLinkBody}
                <a href="mailto:bestuur@dsavdodeka.nl">
                  bestuur@dsavdodeka.nl
                </a>
              </p>
            </div>
          </div>
        </div>
      );

    case "error":
      return (
        <div className="signup-container">
          <PageTitle title={s.pageTitle} />
          <div className="signup-card">
            <h1>{s.errorHeading}</h1>
            <div className="signup-error">
              <p>
                <strong>{s.errorIntro}</strong>
              </p>
              <p>{s.errorBody}</p>
            </div>
            <button
              onClick={() => ctrl.retryStatus()}
              className="signup-btn signup-btn-primary"
            >
              {s.retry}
            </button>
          </div>
        </div>
      );

    case "not-accepted":
      return (
        <div className="signup-container">
          <PageTitle title={s.pageTitle} />
          <div className="signup-card">
            <h1>{s.pendingHeading}</h1>
            <p className="signup-intro">
              {s.pendingBodyBefore}<strong>{ctrl.phase.email}</strong>{s.pendingBodyAfter}
            </p>
            <div className="signup-note">
              {s.pendingQuestions}
              <a href="mailto:bestuur@dsavdodeka.nl">bestuur@dsavdodeka.nl</a>
            </div>
          </div>
        </div>
      );

    case "creating-signup":
      return (
        <div className="signup-container">
          <PageTitle title={s.pageTitle} />
          <div className="signup-card">
            {ctrl.phase.failed ? (
              <>
                <h1>{s.verificationFailedHeading}</h1>
                <div className="signup-error">
                  <p>{s.verificationFailedBody}</p>
                </div>
                {ctrl.status && (
                  <div className="signup-status error">{ctrl.status}</div>
                )}
                <button
                  onClick={() => ctrl.retryRenewal()}
                  className="signup-btn signup-btn-primary"
                >
                  {s.retry}
                </button>
              </>
            ) : (
              <>
                <h1>{s.loading}</h1>
                <p className="signup-intro">
                  {s.verificationBeforeSend}<strong>{ctrl.phase.email}</strong>.
                </p>
              </>
            )}
          </div>
        </div>
      );

    case "verifying":
      return (
        <div className="signup-container">
          <PageTitle title={s.pageTitle} />
          <div className="signup-card">
            <h1>{s.verifying}</h1>
            <p className="signup-intro">{s.verifyingBody}</p>
          </div>
        </div>
      );

    case "complete":
      return (
        <div className="signup-container">
          <PageTitle title={s.completeTitle} />
          <div className="signup-card">
            <div className="signup-success-icon">&#10003;</div>
            <h1>{s.completeHeading}</h1>
            <p>{s.completeBody}</p>
            <button
              onClick={() => ctrl.navigate("/")}
              className="signup-btn signup-btn-primary"
            >
              {s.toHome}
            </button>
          </div>
        </div>
      );

    case "form":
      return (
        <div className="signup-container">
          <PageTitle title={s.pageTitle} />
          <div className="signup-card">
            <h1>{s.heading}</h1>

            {ctrl.phase.expired && (
              <div className="signup-status info">
                {s.expiredNotice}<strong>{ctrl.phase.email}</strong>.
              </div>
            )}

            {!ctrl.phase.expired && ctrl.phase.emailVerified ? (
              <p className="signup-intro">
                {s.verifiedIntroBefore}<strong>{ctrl.phase.email}</strong>{s.verifiedIntroAfter}
              </p>
            ) : (
              <p className="signup-intro">
                {s.unverifiedIntroBefore}<strong>{ctrl.phase.email}</strong>{s.unverifiedIntroAfter}
              </p>
            )}

            <form
              className="signup-form"
              onSubmit={(e) => {
                e.preventDefault();
                ctrl.handleCompleteSignup();
              }}
            >
              {!ctrl.phase.emailVerified && (
                <div className="signup-field">
                  <label htmlFor="verificationCode">{s.verificationCodeLabel}</label>
                  <div className="signup-input-row">
                    <input
                      id="verificationCode"
                      type="text"
                      value={ctrl.verificationCode}
                      onChange={(e) => ctrl.setVerificationCode(e.target.value)}
                      placeholder={s.verificationCodePlaceholder}
                      required
                      disabled={ctrl.loading}
                    />
                    {import.meta.env.DEV && (
                      <button
                        type="button"
                        className="signup-btn signup-btn-secondary"
                        onClick={ctrl.handleLoadCode}
                        disabled={ctrl.loading}
                      >
                        {s.load}
                      </button>
                    )}
                  </div>
                  <small>{s.verificationCodeHint}</small>
                </div>
              )}

              <div className="signup-field">
                <label htmlFor="password">{s.passwordLabel}</label>
                <input
                  id="password"
                  type="password"
                  value={ctrl.password}
                  onChange={(e) => ctrl.setPassword(e.target.value)}
                  placeholder={s.passwordPlaceholder}
                  required
                  disabled={ctrl.loading}
                  minLength={10}
                />
                <small>{s.passwordHint}</small>
              </div>

              <div className="signup-field">
                <label htmlFor="confirmPassword">{s.confirmPasswordLabel}</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={ctrl.confirmPassword}
                  onChange={(e) => ctrl.setConfirmPassword(e.target.value)}
                  placeholder={s.confirmPasswordPlaceholder}
                  required
                  disabled={ctrl.loading}
                />
              </div>

              <button
                type="submit"
                className="signup-btn signup-btn-primary"
                disabled={ctrl.loading}
              >
                {ctrl.loading ? s.activatingBtn : s.activateBtn}
              </button>
            </form>

            {ctrl.status && (
              <div className="signup-status error">{ctrl.status}</div>
            )}
          </div>
        </div>
      );
  }
}

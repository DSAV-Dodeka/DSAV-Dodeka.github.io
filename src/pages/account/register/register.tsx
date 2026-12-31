import {
  useReducer,
  ChangeEvent,
  // FocusEvent,
  useState,
  useRef,
  type SyntheticEvent,
} from "react";
import {
  type RegisterState,
  clientRegister,
  VoltaError,
  isVoltaEnabled,
  setVoltaEnabled,
  isDemoMode,
  isDevMode,
} from "./register-logic.ts";
import { useT, registerStrings } from "$functions/i18n.ts";
import "./register.css";
import PageTitle from "$components/PageTitle.tsx";

const registerReducer = (
  state: RegisterState,
  action: RegisterAction,
): RegisterState => {
  switch (action.type) {
    case "reload":
      return action.new_state;
    case "change": // Both 'change' and 'change_bool' have same effect
    case "change_bool":
      return {
        ...state,
        [action.field]: action.value,
      };
    default:
      throw new Error();
  }
};

type RegisterAction =
  | { type: "reload"; new_state: RegisterState }
  | { type: "change"; field: string; value: string }
  | { type: "change_bool"; field: string; value: boolean };

// Test data for dev mode (prefilled form for easier testing)
const testInitialState: RegisterState = {
  firstname: "Test",
  nameinfix: "van",
  lastname: "Tester",
  initials: "T.T.",
  email: "test@test.nl",
  phone: "0612345678",
  zipcode: "2611 AA",
  city: "Delft",
  address: "Teststraat",
  house_number: "42",
  date_of_birth: "2000-01-15",
  enable_incasso: true,
  iban: "NL18RABO0123459876",
  iban_name: "Test van Tester",
  gender: "0",
  birthday_check: false,
  photos: "ev-1-1",
  plan: "Wedstrijdlid",
  student: "ev-2-1",
  language: "nl-NL",
};

const emptyInitialState: RegisterState = {
  firstname: "",
  nameinfix: "",
  lastname: "",
  initials: "",
  email: "",
  phone: "",
  zipcode: "",
  city: "",
  address: "",
  house_number: "",
  date_of_birth: "",
  enable_incasso: false,
  iban: "",
  iban_name: "",
  gender: "0",
  birthday_check: false,
  photos: "ev-1-1",
  plan: "Wedstrijdlid",
  student: "ev-2-1",
  language: "nl-NL",
};

// Use test data in dev mode and demo mode, empty form in production
const initialState: RegisterState =
  isDevMode || isDemoMode ? testInitialState : emptyInitialState;

export default function Registreer() {
  const t = useT(registerStrings);
  const myStatus = useRef<HTMLDivElement>(null);
  const [state, dispatch] = useReducer(registerReducer, initialState);
  const [submitted, setSubmitted] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [voltaToggle, setVoltaToggle] = useState(isVoltaEnabled());

  const handleVoltaToggle = () => {
    const newValue = !voltaToggle;
    setVoltaToggle(newValue);
    setVoltaEnabled(newValue);
  };

  const somethingWrong = () => {
    setStatus(t.somethingWrong);
  };

  const formIsValid = () => {
    setStatus("");
    return true;
  };

  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();

    if (formIsValid()) {
      const submitState = { ...state };
      setLoading(true);

      clientRegister(submitState).then(
        () => {
          setLoading(false);
          setRegistered(true);
        },
        (e) => {
          setLoading(false);
          console.log(e);

          if (e instanceof VoltaError) {
            setStatus(e.voltaMessage);
          } else {
            somethingWrong();
          }

          if (myStatus.current !== null) {
            myStatus.current.scrollIntoView();
          }
        },
      );
    }
  };

  const handleSubmitClick = () => {
    setSubmitted("submitted");
  };

  const handleFormChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    dispatch({ type: "change", field: name, value });
  };

  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = event.target;
    dispatch({ type: "change", field: name, value });
  };

  const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    dispatch({ type: "change_bool", field: name, value: checked });
  };

  if (registered) {
    return (
      <div>
        <PageTitle title={t.pageTitleDone} />
        <div className="registreerContainer">
          <div className="form register-confirmation">
            <h2>{t.doneHeading}</h2>
            <p>{t.doneBody}</p>
            <p className="register-confirmation-hint">
              {t.doneHint}
              <a href="mailto:bestuur@dsavdodeka.nl">bestuur@dsavdodeka.nl</a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageTitle title={t.pageTitleForm} />
      <div className="registreerContainer">
          <form className="form" onSubmit={handleSubmit}>
            {isDemoMode && (
              <div className="volta-toggle">
                <label className="volta-toggle-label">
                  <input
                    type="checkbox"
                    checked={voltaToggle}
                    onChange={handleVoltaToggle}
                  />
                  <span>{t.voltaLabel}</span>
                </label>
                <small className="volta-toggle-hint">
                  {voltaToggle ? t.voltaOn : t.voltaOff}
                </small>
              </div>
            )}
            <div className={"dropdown"}>
              <label>{t.language}</label>
              <select
                id="language"
                name="language"
                value={state.language}
                onChange={handleSelectChange}
              >
                <option value="nl-NL">Nederlands</option>
                <option value="en-GB">English/Other</option>
              </select>
            </div>
            <input
              className={submitted}
              required
              id="firstname"
              type="text"
              placeholder={t.firstName}
              name="firstname"
              value={state.firstname}
              onChange={handleFormChange}
            />
            <input
              className={submitted}
              id="nameinfix"
              type="text"
              placeholder={t.nameInfix}
              name="nameinfix"
              value={state.nameinfix}
              onChange={handleFormChange}
            />
            <input
              className={submitted}
              required
              id="lastname"
              type="text"
              placeholder={t.lastName}
              name="lastname"
              value={state.lastname}
              onChange={handleFormChange}
            />
            <input
              className={submitted}
              required
              id="initials"
              type="text"
              placeholder={t.initials}
              name="initials"
              value={state.initials}
              onChange={handleFormChange}
            />
            <div className={"dropdown"}>
              <label>{t.gender}</label>
              <select
                id="gender"
                name="gender"
                value={state.gender}
                onChange={handleSelectChange}
              >
                <option value="0">{t.genderMale}</option>
                <option value="1">{t.genderFemale}</option>
                <option value="2">{t.genderOther}</option>
              </select>
            </div>
            <input
              className={submitted}
              required
              id="email"
              type="text"
              placeholder={t.email}
              name="email"
              value={state.email}
              onChange={handleFormChange}
            />
            <input
              className={submitted}
              required
              id="phone"
              type="text"
              placeholder={t.phone}
              name="phone"
              value={state.phone}
              onChange={handleFormChange}
            />
            <div className="dropdown">
              <input
                className={submitted}
                required
                id="zipcode"
                type="text"
                placeholder={t.zipcode}
                name="zipcode"
                value={state.zipcode}
                onChange={handleFormChange}
              />
              <input
                className={submitted}
                required
                id="city"
                type="text"
                placeholder={t.city}
                name="city"
                value={state.city}
                onChange={handleFormChange}
              />
              <input
                className={submitted}
                required
                id="address"
                type="text"
                placeholder={t.address}
                name="address"
                value={state.address}
                onChange={handleFormChange}
              />
              <input
                className={submitted}
                required
                id="house_number"
                type="text"
                placeholder={t.houseNumber}
                name="house_number"
                value={state.house_number}
                onChange={handleFormChange}
              />
              <label>{t.dateOfBirth}</label>
              <input
                className={submitted}
                required
                id="date_of_birth"
                type="date"
                placeholder={t.dateOfBirth}
                name="date_of_birth"
                value={state.date_of_birth}
                onChange={handleFormChange}
              />
            </div>
            <div className={"dropdown"}>
              <label>{t.membershipLabel}</label>
              <select
                id="plan"
                name="plan"
                value={state.plan}
                onChange={handleSelectChange}
              >
                <option value="Wedstrijdlid">{t.wedstrijdlid}</option>
                <option value="Recreantlid">{t.recreantlid}</option>
                <option value="Gastlid">{t.gastlid}</option>
              </select>
            </div>
            <div className="checkbox">
              <label>{t.directDebitConsent}</label>
              <input
                required
                id="enable_incasso"
                type="checkbox"
                name="enable_incasso"
                checked={state.enable_incasso}
                onChange={handleCheckboxChange}
              />
            </div>
            <p className="register-bank-hint">
              {t.nonDutchBanksHint}
              <a href="mailto:bestuur@dsavdodeka.nl">
                bestuur@dsavdodeka.nl
              </a>
            </p>
            <input
              className={submitted}
              required
              id="iban"
              type="text"
              placeholder={t.iban}
              name="iban"
              value={state.iban}
              onChange={handleFormChange}
            />
            <input
              className={submitted}
              required
              id="iban_name"
              type="text"
              placeholder={t.ibanName}
              name="iban_name"
              value={state.iban_name}
              onChange={handleFormChange}
            />
            <div className="checkbox">
              <label>{t.birthdayShareLabel}</label>
              <input
                className={submitted}
                id="birthday_check"
                type="checkbox"
                name="birthday_check"
                checked={state.birthday_check}
                onChange={handleCheckboxChange}
              />
            </div>
            <div className={"dropdown"}>
              <label>{t.studentLabel}</label>
              <select
                id="student"
                name="student"
                value={state.student}
                onChange={handleSelectChange}
              >
                <option value="ev-2-1">{t.studentNo}</option>
                <option value="ev-2-2">{t.studentMbo}</option>
                <option value="ev-2-3">{t.studentHbo}</option>
                <option value="ev-2-4">{t.studentUniversity}</option>
              </select>
            </div>
            <div className={"dropdown"}>
              <label>
                {t.photosLabel}
                <span className="info-tooltip">
                  <span className="info-icon">{t.photoTooltipInfo}</span>
                  <span className="info-tooltip-text">
                    <strong>{t.photoTooltipExternal.split(":")[0]}:</strong>
                    {t.photoTooltipExternal.slice(t.photoTooltipExternal.indexOf(":") + 1)}
                    <br />
                    <br />
                    <strong>{t.photoTooltipInternal.split(":")[0]}:</strong>
                    {t.photoTooltipInternal.slice(t.photoTooltipInternal.indexOf(":") + 1)}
                  </span>
                </span>
              </label>
              <select
                id="photos"
                name="photos"
                value={state.photos}
                onChange={handleSelectChange}
              >
                <option value="ev-1-1">{t.photoYesAll}</option>
                <option value="ev-1-3">{t.photoAskFirst}</option>
                <option value="ev-1-4">{t.photoGroupOnly}</option>
                <option value="ev-1-5">{t.photoInternalOk}</option>
                <option value="ev-1-2">{t.photoNever}</option>
              </select>
            </div>
            <br />
            <button
              className="registerButton"
              disabled={loading}
              id="submit_button"
              onClick={handleSubmitClick}
              type="submit"
            >
              <span>{t.submit}</span>
              <span className={"spinner" + (loading ? " spinning" : "")}></span>
            </button>
            <br />
            <p className="buttonText">
              {t.submitAgree}
              <a
                href="https://dsavdodeka.nl/files/privacyverklaring_dodeka_jan23.pdf"
                target="_blank"
                rel="noreferrer"
                className="privacy_link"
              >
                {t.privacyLink}
              </a>
            </p>
            <div ref={myStatus} id="status" className="formStatus">
              {status.length > 0 ? (
                <span>
                  <strong>{t.errorPrefix}</strong> {status}
                </span>
              ) : (
                ""
              )}
            </div>
          </form>
      </div>
    </div>
  );
}

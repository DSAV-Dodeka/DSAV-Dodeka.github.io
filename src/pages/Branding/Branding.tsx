import { useState } from "react";
import PageTitle from "../../components/PageTitle";
import Modal from "../../components/Modal/Modal";
import Introduction from "./components/Introduction";
import ColorPalette from "./components/ColorPalette";
import Typography from "./components/Typography";
import LogoSection, { LogoVariant } from "./components/LogoSection";
import FormatPicker from "./components/FormatPicker";
import CrapRules from "./components/CrapRules";
import DesignTips from "./components/DesignTips";
import BrandHistory from "./components/BrandHistory";
import { useT } from "$functions/i18n.ts";
import "./Branding.scss";

const brandingStrings = {
  nl: {
    title: "huisstijl",
    introduction: "Huisstijl Introductie",
    colorPalette: "Kleurenpalette",
    typography: "Lettertypes",
    logos: "Logo's",
    crap: "CRAP-regels en toepassing",
    designTips: "Praktische ontwerptips",
    brandHistory: "Herkomst van het logo",
    darkBlue: "Donkerblauw",
    white: "Wit",
  },
  en: {
    title: "brand guide",
    introduction: "Brand guide introduction",
    colorPalette: "Colour palette",
    typography: "Typography",
    logos: "Logos",
    crap: "CRAP rules and application",
    designTips: "Practical design tips",
    brandHistory: "Logo history",
    darkBlue: "Dark blue",
    white: "White",
  },
};

function Branding() {
  const s = useT(brandingStrings);
  const [showModal, setShowModal] = useState(false);
  const [selectedLogo, setSelectedLogo] = useState<{
    logo: LogoVariant;
    colorVariant: "dark" | "white";
  } | null>(null);

  const handleLogoClick = (
    logo: LogoVariant,
    colorVariant: "dark" | "white"
  ) => {
    setSelectedLogo({ logo, colorVariant });
    setShowModal(true);
  };

  return (
    <div className="branding-page">
      {/* Animated background shapes */}
      <div className="branding-bg" aria-hidden="true">
        <div className="branding-bg__shape branding-bg__shape--1" />
        <div className="branding-bg__shape branding-bg__shape--2" />
        <div className="branding-bg__shape branding-bg__shape--3" />
        <div className="branding-bg__shape branding-bg__shape--4" />
        <div className="branding-bg__shape branding-bg__shape--5" />
        <div className="branding-bg__shape branding-bg__shape--6" />
        <div className="branding-bg__shape branding-bg__shape--7" />
        <div className="branding-bg__shape branding-bg__shape--8" />
        <div className="branding-bg__shape branding-bg__shape--9" />
        <div className="branding-bg__shape branding-bg__shape--10" />
        <div className="branding-bg__shape branding-bg__shape--11" />
        <div className="branding-bg__shape branding-bg__shape--12" />
        <div className="branding-bg__shape branding-bg__shape--13" />
      </div>

      <PageTitle title={s.title} />
      {/* Introduction */}
      <section className="branding-section">
        <h2>{s.introduction}</h2>
        <Introduction />
      </section>
      {/* ColorPalette */}
      <section className="branding-section">
        <h2>{s.colorPalette}</h2>
        <ColorPalette />
      </section>
      {/* Typography */}
      <section className="branding-section">
        <h2>{s.typography}</h2>
        <Typography />
      </section>
      {/* LogoSection */}
      <section className="branding-section">
        <h2>{s.logos}</h2>
        <LogoSection onLogoClick={handleLogoClick} />
      </section>
      {/* CrapRules */}
      <section className="branding-section">
        <h2>{s.crap}</h2>
        <CrapRules />
      </section>
      {/* DesignTips */}
      <section className="branding-section">
        <h2>{s.designTips}</h2>
        <DesignTips />
      </section>
      {/* BrandHistory */}
      <section className="branding-section">
        <h2>{s.brandHistory}</h2>
        <BrandHistory />
      </section>

      <Modal
        Title={
          <span>
            {selectedLogo?.logo.name ?? ""}{" "}
            <span style={{ opacity: 0.6, fontWeight: 400, fontSize: "0.75em" }}>
              ({selectedLogo?.colorVariant === "dark" ? s.darkBlue : s.white})
            </span>
          </span>
        }
        Content={
          selectedLogo ? (
            <FormatPicker
              logoName={selectedLogo.logo.name}
              logoId={selectedLogo.logo.id}
              colorVariant={selectedLogo.colorVariant}
              previewSrc={selectedLogo.colorVariant === "dark" ? selectedLogo.logo.previewDark : selectedLogo.logo.previewWhite}
            />
          ) : null
        }
        show={showModal}
        setShow={setShowModal}
      />
    </div>
  );
}

export default Branding;

import {
  type RouteConfig,
  type RouteConfigEntry,
  layout,
  route,
  prefix,
  index,
} from "@react-router/dev/routes";

function buildSiteTree(idPrefix: string): RouteConfigEntry[] {
  const id = (name: string) => idPrefix + name;
  return [
    index("./pages/home/home.tsx", { id: id("home") }),
    route("owee", "./pages/owee/owee.tsx", { id: id("owee") }),
    route("word_lid", "./pages/word-lid/word-lid.tsx", { id: id("word_lid") }),
    ...prefix("contact", [
      index("./pages/contact/contact/contact.tsx", { id: id("contact") }),
      route("sponsors", "./pages/contact/sponsors/sponsors.tsx", {
        id: id("contact.sponsors"),
      }),
      route("vcp", "./pages/contact/vcp/vcp.tsx", { id: id("contact.vcp") }),
      route("donateurs", "./pages/contact/donateurs/donateurs.tsx", {
        id: id("contact.donateurs"),
      }),
    ]),
    ...prefix("trainingen", [
      index("./pages/trainingen/trainingen.tsx", { id: id("trainingen") }),
      route("trainers", "./pages/vereniging/trainers/trainers.tsx", {
        id: id("trainingen.trainers"),
      }),
      route("gezocht", "./pages/vereniging/gezocht/gezocht.tsx", {
        id: id("trainingen.gezocht"),
      }),
      route("sprint_tijden", "./pages/sprint-tijden/sprint-tijden.tsx", {
        id: id("trainingen.sprint_tijden"),
      }),
    ]),
    ...prefix("vereniging", [
      index("./pages/vereniging/vereniging/vereniging.tsx", {
        id: id("vereniging"),
      }),
      route("commissies", "./pages/vereniging/commissies/commissies.tsx", {
        id: id("vereniging.commissies"),
      }),
      route("bestuur", "./pages/vereniging/bestuur/bestuur.tsx", {
        id: id("vereniging.bestuur"),
      }),
      route("eregalerij", "./pages/vereniging/eregalerij/eregalerij.tsx", {
        id: id("vereniging.eregalerij"),
      }),
      route("arnold", "./pages/vereniging/arnold/arnold.tsx", {
        id: id("vereniging.arnold"),
      }),
      route(
        "gezelligheid",
        "./pages/vereniging/gezelligheid/gezelligheid.tsx",
        { id: id("vereniging.gezelligheid") },
      ),
      route("old", "./pages/vereniging/old/old.tsx", {
        id: id("vereniging.old"),
      }),
      route("reglementen", "./pages/vereniging/reglementen/reglementen.tsx", {
        id: id("vereniging.reglementen"),
      }),
    ]),
    // The flow-test page should only be included in development mode
    ...(import.meta.env.DEV
      ? [
          route("flow-test", "./pages/flow-test/flow-test.tsx", {
            id: id("flow-test"),
          }),
        ]
      : []),
    route("admin", "./pages/admin/admin.tsx", { id: id("admin") }),
    route("huisstijl", "./pages/Branding/Branding.tsx", {
      id: id("huisstijl"),
    }),
    route("komkommer", "./pages/komkommer/komkommer.tsx", {
      id: id("komkommer"),
    }),
    route("turfjes", "./pages/turfjes/turfjes.tsx", { id: id("turfjes") }),
    route("reactietest", "./pages/reactietest/reactietest.tsx", {
      id: id("reactietest"),
    }),
    route("sprint", "./pages/sprint-tijden/sprint-alias.tsx", {
      id: id("sprint"),
    }),
    route("sprint_tijden", "./pages/sprint-tijden/sprint-tijden-alias.tsx", {
      id: id("sprint_tijden"),
    }),
    route(
      "trainings_schema",
      "./pages/sprint-tijden/trainings-schema-alias.tsx",
      { id: id("trainings_schema") },
    ),
    route(
      "training_schema",
      "./pages/sprint-tijden/training-schema-alias.tsx",
      { id: id("training_schema") },
    ),
    route("update", "./pages/update/update/update.tsx", { id: id("update") }),
    ...prefix("leden", [
      index("./pages/leden/leden/leden.tsx", { id: id("leden") }),
      route("verjaardagen", "./pages/leden/verjaardagen/verjaardagen.tsx", {
        id: id("leden.verjaardagen"),
      }),
      route("hordes", "./pages/leden/hordes/Hordes.tsx", {
        id: id("leden.hordes"),
      }),
    ]),
    ...prefix("account", [
      route("register", "./pages/account/register/register.tsx", {
        id: id("account.register"),
      }),
      route("signup", "./pages/account/signup/signup.tsx", {
        id: id("account.signup"),
      }),
      route(
        "password-reset",
        "./pages/account/password-reset/password-reset.tsx",
        { id: id("account.password-reset") },
      ),
      route("login", "./pages/account/login/login.tsx", {
        id: id("account.login"),
      }),
      route("email-update", "./pages/account/email-update/email-update.tsx", {
        id: id("account.email-update"),
      }),
      route("delete", "./pages/account/delete/delete.tsx", {
        id: id("account.delete"),
      }),
      route("profile", "./pages/account/profile/profile.tsx", {
        id: id("account.profile"),
      }),
    ]),
    ...prefix("wedstrijden", [
      index("./pages/wedstrijden/wedstrijden/wedstrijden.tsx", {
        id: id("wedstrijden"),
      }),
      route(
        "hoogtepunten",
        "./pages/wedstrijden/hoogtepunten/hoogtepunten.tsx",
        { id: id("wedstrijden.hoogtepunten") },
      ),
      route("records", "./pages/wedstrijden/records/records.tsx", {
        id: id("wedstrijden.records"),
      }),
      route(
        ":wedstrijdPath",
        "./pages/wedstrijden/eigen/wedstrijd-loader.tsx",
        { id: id("wedstrijden.eigen") },
      ),
    ]),
    ...prefix("nieuws", [
      index("./pages/nieuws/nieuws/nieuws.tsx", { id: id("nieuws") }),
      route("spike", "./pages/nieuws/spike/spike.tsx", {
        id: id("nieuws.spike"),
      }),
    ]),
    route("Niels", "./pages/nieuws/niels-redirect.tsx", { id: id("Niels") }),
  ];
}

export default [
  layout("./pages/layout.tsx", [
    ...buildSiteTree("nl."),
    ...prefix("en", buildSiteTree("en.")),
  ]),
  // * matches all URLs, the? makes it optional so it will match / as well
  route("*?", "catchall.tsx"),
] satisfies RouteConfig;

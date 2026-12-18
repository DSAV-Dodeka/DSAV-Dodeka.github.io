import { describe, it, expect } from "vitest";
import { buildMail, maskedMail, splitMailTokens } from "../mail";

describe("buildMail", () => {
  it("defaults to the club domain", () => {
    expect(buildMail("bestuur")).toBe("bestuur" + "@" + "dsavdodeka.nl");
  });
  it("uses a custom domain", () => {
    expect(buildMail("ouddodeka", "gmail.com")).toBe("ouddodeka" + "@" + "gmail.com");
  });
});

describe("maskedMail", () => {
  it("never contains an @", () => {
    expect(maskedMail("bestuur")).toBe("bestuur [at] dsavdodeka.nl");
  });
});

describe("splitMailTokens", () => {
  it("leaves plain text alone", () => {
    expect(splitMailTokens("geen mail hier")).toEqual(["geen mail hier"]);
  });
  it("parses tokens with and without domain", () => {
    expect(splitMailTokens("mail [mail:redaxii] of [mail:quico|gmail.com].")).toEqual([
      "mail ",
      { user: "redaxii", domain: "dsavdodeka.nl" },
      " of ",
      { user: "quico", domain: "gmail.com" },
      ".",
    ]);
  });
  it("handles a token at the start and end", () => {
    expect(splitMailTokens("[mail:a.b]")).toEqual([{ user: "a.b", domain: "dsavdodeka.nl" }]);
  });
});

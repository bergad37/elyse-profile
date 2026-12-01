import { describe, expect, it } from "vitest";
import { prepareInquiry, profile, projects } from "@/lib/portfolio";

const inquiry = {
  name: "Alex",
  email: "alex@example.com",
  company: "",
  service: "Custom Software Development",
  description: "Build an inventory application.",
  budget: "",
  website: "",
};

describe("Truthful project inquiries", () => {
  it("addresses portfolio inquiries to the supplied professional email", () => {
    const result = prepareInquiry(inquiry, profile.email);
    expect("href" in result && result.href.startsWith("mailto:mutagandaelysee2@gmail.com?")).toBe(
      true,
    );
  });
  it("never reports delivery or success without configured email", () => {
    expect(prepareInquiry(inquiry, "")).toEqual({
      error:
        "Email contact is not configured yet. Please connect with me on LinkedIn to discuss your project.",
    });
  });
  it("prepares a real email fallback when an address is supplied", () => {
    const result = prepareInquiry(inquiry, "consultant@example.com");
    expect("href" in result && result.href.startsWith("mailto:consultant@example.com?")).toBe(true);
  });
  it("rejects spam trap input", () => {
    expect(prepareInquiry({ ...inquiry, website: "spam" }, "consultant@example.com")).toEqual({
      error: "Unable to prepare this inquiry.",
    });
  });
  it("validates email before preparing an inquiry", () => {
    expect(
      "error" in prepareInquiry({ ...inquiry, email: "invalid" }, "consultant@example.com"),
    ).toBe(true);
  });
  it("only features the three supplied real repository links", () => {
    expect(projects.map((p) => p.repo)).toEqual([
      "https://github.com/M-Elysee/simple_shell",
      "https://github.com/M-Elysee/alx-low_level_programming",
      "https://github.com/M-Elysee/alx-system_engineering-devops",
    ]);
  });
});

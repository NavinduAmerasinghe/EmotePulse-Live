import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Navbar from "../src/components/Navbar.vue";

describe("Navbar", () => {
  it("shows the project title and tabs", () => {
    const wrapper = mount(Navbar, {
      props: {
        status: "connected",
        activeTab: "live",
      },
    });

    expect(wrapper.text()).toContain("NPW - EmotePulse Live");
    expect(wrapper.text()).toContain("Live Dashboard");
    expect(wrapper.text()).toContain("Settings");
  });

  it("emits change-tab when a tab is clicked", async () => {
    const wrapper = mount(Navbar, {
      props: {
        status: "connected",
        activeTab: "live",
      },
    });

    await wrapper.get("button:nth-of-type(2)").trigger("click");

    expect(wrapper.emitted("change-tab")).toEqual([["settings"]]);
  });
});
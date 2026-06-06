import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import SettingsPanel from "../src/components/SettingsPanel.vue";

// Mock API that resolves immediately with default values
function makeMockApi(overrides = {}) {
  return {
    getAll: vi.fn().mockResolvedValue({ interval: 10, threshold: 0.15 }),
    setInterval: vi.fn().mockResolvedValue({ interval: 10 }),
    setThreshold: vi.fn().mockResolvedValue({ threshold: 0.15 }),
    setAllowedEmotes: vi.fn().mockResolvedValue({ allowedEmotes: ["😀"] }),
    ...overrides,
  };
}

describe("SettingsPanel", () => {
  it("renders the Runtime Settings heading", () => {
    const wrapper = mount(SettingsPanel, {
      props: {
        api: makeMockApi(),
        allowedEmotes: ["😀", "😡", "😮", "😂", "👍"],
      },
    });

    expect(wrapper.text()).toContain("Runtime Settings");
  });

  it("renders the interval input field", () => {
    const wrapper = mount(SettingsPanel, {
      props: {
        api: makeMockApi(),
        allowedEmotes: ["😀", "😡"],
      },
    });

    const inputs = wrapper.findAll("input[type='number']");
    expect(inputs.length).toBeGreaterThanOrEqual(2);
  });

  it("renders the allowed emotes from the prop", () => {
    const wrapper = mount(SettingsPanel, {
      props: {
        api: makeMockApi(),
        allowedEmotes: ["😀", "😡", "😮"],
      },
    });

    expect(wrapper.text()).toContain("😀");
    expect(wrapper.text()).toContain("😡");
    expect(wrapper.text()).toContain("😮");
  });
});

it("renders the Save settings button", () => {
    const wrapper = mount(SettingsPanel, {
      props: {
        api: makeMockApi(),
        allowedEmotes: ["😀"],
      },
    });

    const button = wrapper.find("button");
    expect(button.exists()).toBe(true);
    expect(button.text()).toContain("Save");
  });

  it("calls api.setInterval when Save is clicked", async () => {
    const api = makeMockApi();
    const wrapper = mount(SettingsPanel, {
      props: { api, allowedEmotes: ["😀"] },
    });

    await wrapper.find("button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(api.setInterval).toHaveBeenCalled();
  });

  it("calls api.setThreshold when Save is clicked", async () => {
    const api = makeMockApi();
    const wrapper = mount(SettingsPanel, {
      props: { api, allowedEmotes: ["😀"] },
    });

    await wrapper.find("button").trigger("click");
    await wrapper.vm.$nextTick();

    expect(api.setThreshold).toHaveBeenCalled();
  });
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { nextTick } from "vue";
import LiveStreamPreview from "../src/components/LiveStreamPreview.vue";

describe("LiveStreamPreview", () => {
  it("shows the live preview labels", () => {
    const wrapper = mount(LiveStreamPreview, {
      props: {
        moment: null,
        videoSrc: "/assets/video.mp4",
      },
    });

    expect(wrapper.text()).toContain("LIVE");
    expect(wrapper.text()).toContain("Live Event Preview");
    expect(wrapper.text()).toContain("NPW - EmotePulse Live");
  });

  it("shows a moment emote when a significant moment arrives", async () => {
    const wrapper = mount(LiveStreamPreview, {
      props: {
        moment: null,
        videoSrc: "/assets/video.mp4",
      },
    });

    await wrapper.setProps({
      moment: {
        id: "1",
        emote: "😀",
        significant: true,
      },
    });
    await nextTick();

    expect(wrapper.text()).toContain("😀");
  });
});
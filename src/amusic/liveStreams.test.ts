import { describe, expect, it } from "vitest";

import type { Radio } from "@/plugins/api/interfaces";
import { withLiveVideo } from "./liveStreams";

describe("withLiveVideo", () => {
  it("keeps the stations with a picture, in their order", () => {
    const names = ["Radio Veronica", "KINK", "NPO 3FM", "NPO Radio 5"];
    const stations = names.map((name) => ({ name }) as Radio);
    expect(withLiveVideo(stations).map((s) => s.name)).toEqual([
      "Radio Veronica",
      "NPO 3FM",
    ]);
  });
});

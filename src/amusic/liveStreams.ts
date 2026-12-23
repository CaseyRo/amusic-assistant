import type { Radio } from "@/plugins/api/interfaces";

/**
 * The library stations that also send a live picture, by name. The office mirror
 * plays that picture when one of these is on; keep the names equal to the ones in
 * src/ha/radioVideo.ts of the hausgeist repo.
 */
const STATIONS_WITH_VIDEO = new Set([
  "NPO Radio 1",
  "NPO Radio 2",
  "NPO 3FM",
  "NPO Klassiek",
  "Radio Veronica",
]);

/** Only the stations that have a live picture, in the order given. */
export const withLiveVideo = (stations: Radio[]): Radio[] =>
  stations.filter((station) => STATIONS_WITH_VIDEO.has(station.name));

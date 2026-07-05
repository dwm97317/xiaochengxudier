import common from "./lang.json";
import commonKeyFallbacks from "./common-key-fallbacks";
import commonEnFallbacks from "./common-en-fallbacks";

export const en = {
  common: {
    ...common,
    ...commonKeyFallbacks,
    ...commonEnFallbacks,
  },
  page_my: {
    apply_for_inspection: commonEnFallbacks["申请查验"] || common["申请查验"],
  },
};

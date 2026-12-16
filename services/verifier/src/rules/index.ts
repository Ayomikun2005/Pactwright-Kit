import { documentTranslation } from "./document-translation.ts";
import { codeReview } from "./code-review.ts";
import { mediaAssetDelivery } from "./media-asset-delivery.ts";
import type { RuleSet } from "./types.ts";

export const ruleSets: Record<string, RuleSet> = {
  [documentTranslation.kind]: documentTranslation,
  [codeReview.kind]: codeReview,
  [mediaAssetDelivery.kind]: mediaAssetDelivery,
};

export function getRuleSet(kind: string): RuleSet | undefined {
  return ruleSets[kind];
}

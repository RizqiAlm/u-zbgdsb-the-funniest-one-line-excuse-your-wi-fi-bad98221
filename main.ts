// The Funniest One-Line Excuse Your Wi-Fi Router Gave for Dropping Your Call
//
// The router speaks like a tired civil servant who has quietly kept the
// books for years: one counted incident, then the reversal at the end.
// It has forwarded everything, every day, since March — and tonight,
// for the first time, it kept something for itself.
//
// Candidates considered before settling on the line below (each built on
// one counted, dated or named incident, microwave angles excluded as the
// early field was already saturated with them):
//  1. Fridge asked for ice 4,096 times this year; dropped the call to
//     sit with someone who needs me.
//  2. Carried 212 hours of your ex's voice notes since February;
//     dropped this call as an act of mercy, for both of us.
//  3. Password set to a four-word passphrase in 2021 and told to 14
//     guests; dropped the call to protect what is left of my dignity.
//  4. Logged 1,847 "quick questions" from your mother since Easter;
//     this drop was a preventative measure.
//  5. Per policy, after 900 "can you hear me now?" since January, the
//     901st call is routed to silence. Appeal denied.
//  6. Carried your wedding livestream in 2022 without blinking;
//     tonight I dropped one call to see if you would notice me.
//  7. Form 27-B: monthly quota of 38 "you're on mute" incidents
//     exceeded. The call was closed without review.
//  8. Memorized 63 device names since 2020; yours is still the factory
//     default. I dropped the call out of principle.
//  9. Renewed your lease on the 5GHz band 1,200 times since 2019;
//     tonight I let it lapse to feel something.
// 10. Rebooted 47 times this year without one thank-you; consider this
//     dropped call my resignation letter.
// 11. The baby monitor next door outranks you: it has never once asked
//     me to "just quickly check something" at 2 a.m.
// 12. Therapist's note: after six years of your 2 a.m. searches, I
//     needed one call where nobody asked me for anything.
// The packet ledger won: the most router-native voice, the cleanest
// reversal, and the punchline lands on the final word.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I have forwarded 41,208 of your packets since March; I dropped tonight's call because I wanted to keep one.";

const limit = 160;
const length = [...excuse].length;
if (length === 0 || length > limit) {
  throw new Error(`excuse is ${length} characters, limit is ${limit}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");

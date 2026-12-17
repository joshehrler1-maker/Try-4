# Grand Prix voice direction

[Open the 1,200-line review](Grand-Prix-Delivery.csv). Filter Priority to **1 Retake** for eight pronunciations of Mochi and eight laughter cues. Then audition **2 Check**. The remaining clips have suggested delivery directions for comparison. A low priority does not certify a performance.

Each row identifies the exact bank and zero-based MP3 index. The Review column distinguishes 39 individually heard takes from 1,161 screened by measurement. The stress and phrasing suggestions are editorial starting points generated from wording, driver and event. The specific notes on listened rows are listening judgments.

## How to audition

Compare at the same volume. Try the line first without music, then just after its race cue. Listen for the emotion before the last syllable. If a player can tell who won before the sentence ends, let the voice settle naturally. Save big upward sweeps for real questions or delighted disbelief.

- Whisker can burst into the first word and spend the remaining breath on the cheer.
- Luna can move from quiet disbelief to a bright discovery.
- Onyx can sound pleased through a confident held vowel.
- Clover can let excitement run through the phrase without stopping at each punctuation mark.
- Nimbus can smile through a relaxed, longer middle vowel.
- Mochi can alternate a quick pickup with a stretched payoff. Check MOH-chee first.
- Saffron can drive the first stressed syllable harder and release quickly.
- Domino can leave a beat before the joke and finish dryly.

## Reference and limits

I listened to 16 actor recordings from [Livingstone and Russo’s RAVDESS](https://zenodo.org/records/1188976), using [this audio mirror](https://github.com/sihanoor/RAVDESS). Actors 01, 02, 05 and 08 each performed statement 01, repetition 01, in neutral, normal happiness, strong happiness and strong surprise. These are acted comparisons. No human samples are included. See also [Good vibrations](https://pmc.ncbi.nlm.nih.gov/articles/PMC7093353/) for research on positive vocal emotion.

The [review workflow](../.github/workflows/gp-delivery-review.yml) analyzed the stored MP3s before game mixing. Pitch span is the 90th minus 10th percentile in semitones. Final change compares the median of the last five voiced frames with frames 20 through 10 from the end, sampled every 10 ms. Gaps and tracking errors can distort this estimate. Changes of nine semitones or more in either direction need an ear check. For energetic cues, a span below four semitones or a drop of at least two flags a comparison. These are screening choices, not human norms or emotion scores.

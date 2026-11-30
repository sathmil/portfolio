import { CaseStudyHeader, Chapter } from "@/components/CaseStudy";
import { DiagramFrame, Flow } from "@/components/Diagram";
import remAccuracyFigure from "@/assets/somnivore-rem-accuracy.svg";
import overallAccuracyFigure from "@/assets/somnivore-overall-accuracy.svg";

export function Somnivore() {
  return (
    <article>
      <CaseStudyHeader
        title="when a sleep-scoring classifier fails silently"
        subtitle="validating automated REM detection under pharmacological challenge."
        meta="python · edf+ · mixed-effects models — 2026"
        links={[
          { label: "validation code", href: "https://github.com/sathmil/somnivore-validation" },
        ]}
      />

      <Chapter index="01" title="why">
        <p>
          Automated sleep scoring is now standard in rodent sleep research: it is faster than manual
          scoring and, under ordinary conditions, close enough to it. The assumption underneath that
          practice is that classifier accuracy is roughly stable across experimental conditions.
        </p>
        <p>
          This work asked whether that holds when the condition is a drug intended to change sleep
          architecture — the exact situation in which the automated scores matter most.
        </p>
      </Chapter>

      <Chapter index="02" title="system">
        <p>
          Somnivore is sleep-scoring software: a human labels a subset of EEG/EMG epochs, the system
          classifies the full recording into Wake, NREM, and REM at four-second intervals, and a
          human then reviews and corrects the automated output. Both the raw automated scores and
          the corrected scores are retained, which makes the pair a usable ground-truth comparison.
        </p>
        <p>
          The study behind this analysis was an apamin dose-response experiment in mice, run in
          Stanford's Heller Laboratory.
        </p>
      </Chapter>

      <dl className="measure mb-20 grid grid-cols-2 gap-x-8 gap-y-6 border-y py-6 sm:grid-cols-4">
        {[
          { figure: "47", label: "recordings from 12 mice" },
          { figure: "2.0M+", label: "epochs compared, auto vs. corrected" },
          { figure: "93.7%", label: "overall agreement" },
          { figure: "κ = 0.88", label: "Cohen's kappa" },
        ].map((n) => (
          <div key={n.label}>
            <dt className="sr-only">{n.label}</dt>
            <dd>
              <span className="block text-2xl">{n.figure}</span>
              <span className="meta mt-1 block lowercase">{n.label}</span>
            </dd>
          </div>
        ))}
        <p className="meta col-span-full lowercase">
          doses: saline, 1, 2, 3, 4 and 5 ng apamin (6, 10, 11, 12, 6 and 2 recordings). mice were
          reused across doses in a crossover design.
        </p>
      </dl>

      <DiagramFrame caption="analysis pipeline">
        <Flow
          steps={["EDF+ export", "custom parser", "score alignment", "error analysis", "LME model"]}
        />
      </DiagramFrame>

      <Chapter index="03" title="engineering">
        <p>
          Somnivore's EDF+ output does not deserialize cleanly with off-the-shelf readers, so the
          first piece was a custom parser for its annotation layout. The second was alignment:
          automated and corrected score streams must be matched epoch-for-epoch across 47
          recordings, with mismatched lengths and offsets resolved rather than truncated away.
        </p>
        <p>
          On top of the aligned streams, every missed REM epoch was classified by what it was
          instead assigned to, giving a per-condition confusion structure rather than a single
          accuracy number. A linear mixed-effects model handled the repeated-measures design
          (multiple doses per animal), and the 5 ng post-injection period was subdivided into
          four-hour windows to see whether the effect was uniform in time.
        </p>
        <p>
          One cohort was identified and excluded after an anomaly in the aligned scores was traced
          back to an artifact in the source recordings rather than to the analysis.
        </p>
      </Chapter>

      <Chapter index="04" title="failure">
        <p>From saline through 4 ng, the classifier looked reliable. At 5 ng it did not.</p>
      </Chapter>

      <p className="my-16 text-center font-serif text-4xl sm:text-5xl">
        77.9% <span className="text-faint">→</span> 45.7%
      </p>
      <p className="meta measure mx-auto mb-16 text-center lowercase">REM detection, 4 ng → 5 ng</p>

      <figure className="my-12">
        <img
          src={remAccuracyFigure}
          alt="Dumbbell chart of REM detection accuracy before and after injection by dose: saline through 4ng show a small 1-2 point decline, 5ng shows a 32-point collapse from 77.9% to 45.7%"
          width={970}
          height={620}
          loading="lazy"
          className="w-full border"
        />
        <figcaption className="meta mt-3 lowercase">
          REM accuracy, pre- vs. post-injection, by dose
        </figcaption>
      </figure>

      <Chapter index="05" title="diagnosis">
        <p>
          The interesting part is not that accuracy fell. It is that REM prevalence in the corrected
          scores stayed approximately unchanged across the same transition. The animals were still
          entering REM at similar rates; the classifier had stopped recognizing it.
        </p>
        <p>
          The error analysis showed the missed epochs were increasingly assigned to Wake rather than
          NREM — a directional failure, not diffuse noise. An aggregate REM-time summary computed
          from raw automated scores would have reported a REM deficit that the corrected data does
          not support.
        </p>
      </Chapter>

      <figure className="my-12">
        <img
          src={overallAccuracyFigure}
          alt="Bar chart of overall auto-scorer accuracy by dose, ranging narrowly from 92.0% to 95.6% with no dose standing out — the REM-specific collapse at 5ng is invisible in this metric"
          width={700}
          height={480}
          loading="lazy"
          className="w-full border"
        />
        <figcaption className="meta mt-3 lowercase">
          overall accuracy by dose — flat, and hiding the failure above
        </figcaption>
      </figure>

      <Chapter index="06" title="implications">
        <p>
          At some doses, using the raw automated scores would have changed the interpretation of the
          experiment. The biological phenomenon had not disappeared; the measurement system had
          changed behavior — and the summary statistic most people would look at was capable of
          hiding that.
        </p>
        <p>
          What is demonstrated here is the failure and its direction. Why the classifier fails at
          this dose is not established: apamin-associated changes in EEG/EMG features are a
          plausible mechanism, not a result.
        </p>
      </Chapter>

      <Chapter index="07" title="next">
        <p>
          More animals to tighten the dose-response estimate, finer time bins within the
          post-injection window, and spectral analysis of the EEG/EMG signal to test whether the
          feature space the classifier relies on is what moves.
        </p>
      </Chapter>
    </article>
  );
}

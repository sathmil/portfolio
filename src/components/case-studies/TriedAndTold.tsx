import { CaseStudyHeader, Chapter } from "@/components/CaseStudy";
import { DiagramFrame, Flow } from "@/components/Diagram";
import preview from "@/assets/tried-and-told-preview.jpg";

export function TriedAndTold() {
  return (
    <article>
      <CaseStudyHeader
        title="tried & told"
        subtitle="finding useful first-person beauty reviews without reading fifty threads."
        meta="go · python · information retrieval — 2026 · in progress"
      />

      <Chapter index="01" title="why">
        <p>
          Almost everything written about a cosmetic product is either an advertisement or an
          aggregate score. The genuinely useful text — someone describing what a formula did to
          their skin over three weeks — is scattered across forums, comment threads, and personal
          blogs, and general web search is not built to surface it.
        </p>
        <p>
          The question was whether a narrow vertical index, built for one kind of document, could
          find first-person accounts that a general engine buries.
        </p>
      </Chapter>

      <Chapter index="02" title="system">
        <p>
          Tried & Told is a search engine, not an interface over someone else's search API. The
          crawler, the index, the ranking, and the serving layer were all implemented.
        </p>
      </Chapter>

      <DiagramFrame caption="lexical path">
        <Flow steps={["web", "crawler", "parse + dedup", "inverted index", "BM25"]} />
      </DiagramFrame>
      <DiagramFrame caption="semantic path">
        <Flow steps={["documents", "embeddings", "HNSW"]} />
      </DiagramFrame>
      <DiagramFrame caption="fusion and serving">
        <Flow steps={["BM25 + HNSW", "reciprocal rank fusion", "go api", "interface"]} />
      </DiagramFrame>

      <Chapter index="03" title="engineering">
        <p>
          The index is disk-backed: postings are written in segments with delta and varint
          compression, and a segment-based garbage collector reclaims space as documents are
          replaced. Positions are stored alongside document IDs so phrase queries can be resolved
          exactly rather than approximated by proximity heuristics.
        </p>
        <p>
          Crawling is crash-resumable — frontier state and fetch progress are persisted, so a
          killed process restarts where it stopped rather than refetching a site. Duplicate
          detection runs in two layers: a Bloom filter to reject URLs and exact documents cheaply,
          and SimHash to catch near-duplicates, which are common when the same review is syndicated
          across affiliate sites.
        </p>
        <p>
          Ranking combines BM25 over the lexical index with approximate nearest-neighbor retrieval
          over an HNSW graph, merged with reciprocal rank fusion.
        </p>
      </Chapter>

      <Chapter index="04" title="decisions">
        <p>
          <span className="italic">Why a custom index rather than an existing engine?</span> The
          document population is small and unusually homogeneous. Owning the postings format made it
          possible to store what this corpus actually needs — positions, per-document provenance —
          without paying for a general-purpose engine's operational surface.
        </p>
        <p>
          <span className="italic">Why fusion rather than one retriever?</span> BM25 is precise when
          the query uses the vocabulary of the review; embeddings are better when it doesn't
          ("stings on broken skin"). Reciprocal rank fusion needs no score calibration between the
          two, which matters because their score distributions are not comparable.
        </p>
        <p>
          <span className="italic">Why Go for serving and Python for the pipeline?</span> The API
          benefits from predictable concurrency and low allocation pressure; the offline embedding
          and evaluation work benefits from the Python ecosystem. The boundary between them is the
          index on disk.
        </p>
      </Chapter>

      <Chapter index="05" title="results">
        <p>
          The current index holds 835 first-person reviews crawled from 45 sites, covered by 163
          automated tests spanning the postings format, compression round-trips, crawler resumption,
          and ranking behavior.
        </p>
      </Chapter>

      <figure className="my-12">
        <img
          src={preview}
          alt="Search results page showing first-person review snippets with source and date"
          width={1024}
          height={768}
          loading="lazy"
          className="w-full border"
        />
        <figcaption className="meta mt-3 lowercase">results view</figcaption>
      </figure>

      <Chapter index="06" title="reflections">
        <p>
          Compression and garbage collection were less difficult than expected; deciding what counts
          as a duplicate was harder. Syndicated reviews differ by a sentence of boilerplate, and a
          SimHash threshold tight enough to catch them occasionally collapsed two genuinely
          different accounts of the same product.
        </p>
        <p>
          The part I'd do differently is evaluation. I built retrieval before I had a labeled set to
          judge it with, which meant early ranking changes were argued rather than measured.
        </p>
      </Chapter>
    </article>
  );
}

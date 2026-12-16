<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kawaraban — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kawaraban-v1`
- **Display Name**: Kawaraban News Medium Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kawarabanNewsMediumToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kawarabanNewsMediumToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MirroredArticle` (PK: `entityId`) — An append-only Datom-log entry mirroring a real-world news article: headline, canonical link, bounded fair-use excerpt, and outlet attribution.
- `NewsOutlet` (PK: `entityId`) — A real-world media organization whose articles are mirrored by kawaraban. Carries outlet identity, jurisdiction, and registration metadata.
- `Section` (PK: `entityId`) — A surface (面) classification within the kawaraban taxonomy — e.g. 一面, 政治, 経済, 国際, 社会, 文化, 科学, スポーツ.
- `DatomLogEntry` (PK: `entityId`) — An individual append-only fact in the kotoba Datom log, recording a single as-of assertion about a mirrored entity.
- `AttestationRecord` (PK: `entityId`) — An Ed25519/CACAO-minted attestation binding a mirrored article to its source provenance, used for BOOTSTRAP-ATTESTATION-live-ingest verification.
- `WireRoute` (PK: `entityId`) — An actor-to-actor wire route in the Itonami operations plane, defining how kawaraban mirrors and forwards attributed public events to downstream actors.

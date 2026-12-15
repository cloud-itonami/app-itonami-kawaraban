export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kawaraban" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kawaraban-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kawarabannewsmedium" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKawaraban" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kawaraban News Medium Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Edo-period-inspired news medium that mirrors public events as attributed Datom-log entries across outlets, sections, and actor wires." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kawaraban-news-medium-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MirroredArticle": "entityId",
  "NewsOutlet": "entityId",
  "Section": "entityId",
  "ActorWire": "entityId",
  "DatomEntry": "entityId",
  "PublicationAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-mirrored-article": {
    "objectType": "MirroredArticle",
    "primaryKey": "entityId"
  },
  "register-news-outlet": {
    "objectType": "NewsOutlet",
    "primaryKey": "entityId"
  },
  "assign-section": {
    "objectType": "MirroredArticle",
    "primaryKey": "entityId"
  },
  "mint-publication-attestation": {
    "objectType": "PublicationAttestation",
    "primaryKey": "entityId"
  },
  "route-actor-wire": {
    "objectType": "ActorWire",
    "primaryKey": "entityId"
  },
  "supersede-datom-entry": {
    "objectType": "DatomEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

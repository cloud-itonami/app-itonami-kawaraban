export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kawaraban" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kawaraban-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kawarabannewsmedium" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKawaraban" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kawaraban News Medium Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami kawaraban (瓦版) news medium, modeling mirrored public events, outlet provenance, section taxonomy, and append-only Datom-log attestation trails." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kawarabanNewsMediumToRepositoryAnchor",
    "fromObject": "MirroredArticle",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kawarabanNewsMediumToCanonicalParent",
    "fromObject": "MirroredArticle",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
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
  "DatomLogEntry": "entityId",
  "AttestationRecord": "entityId",
  "WireRoute": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "mirror-article": {
    "objectType": "MirroredArticle",
    "primaryKey": "entityId"
  },
  "register-outlet": {
    "objectType": "NewsOutlet",
    "primaryKey": "entityId"
  },
  "mint-attestation": {
    "objectType": "AttestationRecord",
    "primaryKey": "entityId"
  },
  "validate-datom-entry": {
    "objectType": "DatomLogEntry",
    "primaryKey": "entityId"
  },
  "activate-wire-route": {
    "objectType": "WireRoute",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

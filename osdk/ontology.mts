import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kawaraban under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMirroredArticle = defineObject({
  apiName: "MirroredArticle",
  displayName: "Mirrored Article",
  pluralDisplayName: "Mirrored Articles",
  description: "An append-only Datom-log entry mirroring a real-world news article: headline, canonical link, bounded fair-use excerpt, and originating outlet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headline: str(),
    canonicalLink: str(),
    fairUseExcerpt: str(),
    asOfTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNewsOutlet = defineObject({
  apiName: "NewsOutlet",
  displayName: "News Outlet",
  pluralDisplayName: "News Outlets",
  description: "A real-world media organization whose articles are mirrored into the Kawaraban Datom log.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outletName: str(),
    outletUrl: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSection = defineObject({
  apiName: "Section",
  displayName: "Section (面)",
  pluralDisplayName: "Section (面)s",
  description: "A surface (面) classification such as 政治, 経済, 国際, 社会, 文化, 科学, or スポーツ used to categorize mirrored articles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionName: str(),
    sectionCode: str(),
    sortOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorWire = defineObject({
  apiName: "ActorWire",
  displayName: "Actor Wire",
  pluralDisplayName: "Actor Wires",
  description: "A connective wire between Itonami-plane actors that routes attributed public events actor-to-actor without authoring source claims.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceActor: str(),
    targetActor: str(),
    wireProtocol: str(),
    lastRoutedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEntry = defineObject({
  apiName: "DatomEntry",
  displayName: "Datom Log Entry",
  pluralDisplayName: "Datom Log Entrys",
  description: "A single append-only fact in the Kotoba Datom log representing one attributed assertion about the world.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subject: str(),
    predicate: str(),
    value: str(),
    ingestedAt: ts(),
    isSuperseded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationAttestation = defineObject({
  apiName: "PublicationAttestation",
  displayName: "Publication Attestation",
  pluralDisplayName: "Publication Attestations",
  description: "An Ed25519/CACAO-signed attestation certifying that a mirrored article was faithfully ingested from its source outlet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signature: str(),
    publicKeyFingerprint: str(),
    attestedAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOutletPublishesArticle = defineLink({
  apiName: "outletPublishesArticle",
  one: {
    object: objNewsOutlet,
    metadata: {
      apiName: "publishedArticles",
      displayName: "publishedArticles",
      pluralDisplayName: "publishedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMirroredArticle,
    metadata: {
      apiName: "publishingOutlet",
      displayName: "publishingOutlet",
      pluralDisplayName: "publishingOutlet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArticleCategorizedBySection = defineLink({
  apiName: "articleCategorizedBySection",
  one: {
    object: objMirroredArticle,
    metadata: {
      apiName: "sectionAssignments",
      displayName: "sectionAssignments",
      pluralDisplayName: "sectionAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSection,
    metadata: {
      apiName: "categorizedArticles",
      displayName: "categorizedArticles",
      pluralDisplayName: "categorizedArticles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArticleBackedByDatom = defineLink({
  apiName: "articleBackedByDatom",
  one: {
    object: objMirroredArticle,
    metadata: {
      apiName: "datomEntries",
      displayName: "datomEntries",
      pluralDisplayName: "datomEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEntry,
    metadata: {
      apiName: "backingArticle",
      displayName: "backingArticle",
      pluralDisplayName: "backingArticle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorWireRoutesArticle = defineLink({
  apiName: "actorWireRoutesArticle",
  one: {
    object: objActorWire,
    metadata: {
      apiName: "routedArticles",
      displayName: "routedArticles",
      pluralDisplayName: "routedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMirroredArticle,
    metadata: {
      apiName: "routingWire",
      displayName: "routingWire",
      pluralDisplayName: "routingWire",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArticleCertifiedByAttestation = defineLink({
  apiName: "articleCertifiedByAttestation",
  one: {
    object: objMirroredArticle,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationAttestation,
    metadata: {
      apiName: "certifiedArticle",
      displayName: "certifiedArticle",
      pluralDisplayName: "certifiedArticle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestMirroredArticle = defineCreateObjectAction({
  objectType: objMirroredArticle,
  apiName: "ingest-mirrored-article",
  displayName: "Ingest Mirrored Article",
  description: "Append a new mirrored article entry to the Datom log from a source outlet, recording headline, canonical link, and bounded excerpt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    headline: reqStr(),
    canonicalLink: reqStr(),
    fairUseExcerpt: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterNewsOutlet = defineCreateObjectAction({
  objectType: objNewsOutlet,
  apiName: "register-news-outlet",
  displayName: "Register News Outlet",
  description: "Register a new real-world media outlet into the Kawaraban mirror pipeline with its name, URL, and activation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outletName: reqStr(),
    outletUrl: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignSection = defineCreateObjectAction({
  objectType: objMirroredArticle,
  apiName: "assign-section",
  displayName: "Assign Section",
  description: "Assign a section (面) classification to a mirrored article for surface-level categorization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    headline: reqStr(),
    canonicalLink: reqStr(),
    fairUseExcerpt: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMintPublicationAttestation = defineCreateObjectAction({
  objectType: objPublicationAttestation,
  apiName: "mint-publication-attestation",
  displayName: "Mint Publication Attestation",
  description: "Generate an Ed25519/CACAO-signed attestation certifying faithful ingestion of a mirrored article.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signature: reqStr(),
    publicKeyFingerprint: reqStr(),
    attestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRouteActorWire = defineCreateObjectAction({
  objectType: objActorWire,
  apiName: "route-actor-wire",
  displayName: "Route Actor Wire",
  description: "Route an attributed public event through an actor-to-actor wire, updating the last-routed timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceActor: reqStr(),
    targetActor: reqStr(),
    wireProtocol: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSupersedeDatomEntry = defineCreateObjectAction({
  objectType: objDatomEntry,
  apiName: "supersede-datom-entry",
  displayName: "Supersede Datom Entry",
  description: "Mark a Datom log entry as superseded by a newer assertion, preserving the append-only as-of trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subject: reqStr(),
    predicate: reqStr(),
    value: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

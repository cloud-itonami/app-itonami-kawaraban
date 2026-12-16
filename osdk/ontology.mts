import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMirroredArticle = defineObject({
  apiName: "MirroredArticle",
  displayName: "Mirrored Article",
  pluralDisplayName: "Mirrored Articles",
  description: "An append-only Datom-log entry mirroring a real-world news article: headline, canonical link, bounded fair-use excerpt, and outlet attribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headline: str(),
    canonicalLink: str(),
    fairUseExcerpt: str(),
    outletId: str(),
    sectionId: str(),
    asOfTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNewsOutlet = defineObject({
  apiName: "NewsOutlet",
  displayName: "News Outlet",
  pluralDisplayName: "News Outlets",
  description: "A real-world media organization whose articles are mirrored by kawaraban. Carries outlet identity, jurisdiction, and registration metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outletName: str(),
    outletUrl: str(),
    jurisdictionCode: str(),
    registrationTimestamp: ts(),
    activeFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSection = defineObject({
  apiName: "Section",
  displayName: "Section (面)",
  pluralDisplayName: "Section (面)s",
  description: "A surface (面) classification within the kawaraban taxonomy — e.g. 一面, 政治, 経済, 国際, 社会, 文化, 科学, スポーツ.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionLabel: str(),
    sectionRomaji: str(),
    sortOrder: int(),
    activeFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomLogEntry = defineObject({
  apiName: "DatomLogEntry",
  displayName: "Datom Log Entry",
  pluralDisplayName: "Datom Log Entrys",
  description: "An individual append-only fact in the kotoba Datom log, recording a single as-of assertion about a mirrored entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectId: str(),
    predicate: str(),
    objectValue: str(),
    asOfTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationRecord = defineObject({
  apiName: "AttestationRecord",
  displayName: "Attestation Record",
  pluralDisplayName: "Attestation Records",
  description: "An Ed25519/CACAO-minted attestation binding a mirrored article to its source provenance, used for BOOTSTRAP-ATTESTATION-live-ingest verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    articleId: str(),
    signatureDigest: str(),
    mintTimestamp: ts(),
    verifiedFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireRoute = defineObject({
  apiName: "WireRoute",
  displayName: "Wire Route",
  pluralDisplayName: "Wire Routes",
  description: "An actor-to-actor wire route in the Itonami operations plane, defining how kawaraban mirrors and forwards attributed public events to downstream actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceActor: str(),
    targetActor: str(),
    routeLabel: str(),
    activeFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkSectionClassifiesArticle = defineLink({
  apiName: "sectionClassifiesArticle",
  one: {
    object: objSection,
    metadata: {
      apiName: "classifiedArticles",
      displayName: "classifiedArticles",
      pluralDisplayName: "classifiedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMirroredArticle,
    metadata: {
      apiName: "classifyingSection",
      displayName: "classifyingSection",
      pluralDisplayName: "classifyingSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArticleHasDatomFacts = defineLink({
  apiName: "articleHasDatomFacts",
  one: {
    object: objMirroredArticle,
    metadata: {
      apiName: "datomFacts",
      displayName: "datomFacts",
      pluralDisplayName: "datomFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLogEntry,
    metadata: {
      apiName: "subjectArticle",
      displayName: "subjectArticle",
      pluralDisplayName: "subjectArticle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArticleCarriesAttestation = defineLink({
  apiName: "articleCarriesAttestation",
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
    object: objAttestationRecord,
    metadata: {
      apiName: "attestedArticle",
      displayName: "attestedArticle",
      pluralDisplayName: "attestedArticle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOutletFeedsWireRoute = defineLink({
  apiName: "outletFeedsWireRoute",
  one: {
    object: objNewsOutlet,
    metadata: {
      apiName: "wireRoutes",
      displayName: "wireRoutes",
      pluralDisplayName: "wireRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWireRoute,
    metadata: {
      apiName: "feedingOutlet",
      displayName: "feedingOutlet",
      pluralDisplayName: "feedingOutlet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kawarabanNewsMediumToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kawarabanNewsMediumGovernedRecords",
      displayName: "kawarabanNewsMediumGovernedRecords",
      pluralDisplayName: "kawarabanNewsMediumGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMirroredArticle,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kawarabanNewsMediumToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kawarabanNewsMediumDomainItems",
      displayName: "kawarabanNewsMediumDomainItems",
      pluralDisplayName: "kawarabanNewsMediumDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMirroredArticle,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionMirrorArticle = defineCreateObjectAction({
  objectType: objMirroredArticle,
  apiName: "mirror-article",
  displayName: "Mirror Article",
  description: "Create a new MirroredArticle record by mirroring a real-world news article into the Datom log, capturing headline, canonical link, bounded fair-use excerpt, and outlet attribution.",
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

export const actionRegisterOutlet = defineCreateObjectAction({
  objectType: objNewsOutlet,
  apiName: "register-outlet",
  displayName: "Register Outlet",
  description: "Register a new real-world media organization in the kawaraban registry with jurisdiction, URL, and active status metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outletName: reqStr(),
    outletUrl: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMintAttestation = defineCreateObjectAction({
  objectType: objAttestationRecord,
  apiName: "mint-attestation",
  displayName: "Mint Attestation",
  description: "Mint an Ed25519/CACAO attestation binding a MirroredArticle to its source provenance for BOOTSTRAP-ATTESTATION-live-ingest verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    articleId: reqStr(),
    signatureDigest: reqStr(),
    mintTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateDatomEntry = defineCreateObjectAction({
  objectType: objDatomLogEntry,
  apiName: "validate-datom-entry",
  displayName: "Validate Datom Entry",
  description: "Run VALIDATE_ONLY admission checks on a Datom log entry, computing the validation digest and setting the egress posture flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectId: reqStr(),
    predicate: reqStr(),
    objectValue: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateWireRoute = defineCreateObjectAction({
  objectType: objWireRoute,
  apiName: "activate-wire-route",
  displayName: "Activate Wire Route",
  description: "Activate or deactivate an actor-to-actor wire route in the Itonami operations plane, controlling whether kawaraban forwards attributed public events to the target actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceActor: reqStr(),
    targetActor: reqStr(),
    routeLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

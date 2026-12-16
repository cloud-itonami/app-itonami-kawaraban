import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NewsOutlet } from './NewsOutlet.js';
import type { Section } from './Section.js';
import type { DatomLogEntry } from './DatomLogEntry.js';
import type { AttestationRecord } from './AttestationRecord.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MirroredArticle {
  export type PropertyKeys =
    | 'asOfTimestamp'
    | 'canonicalLink'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fairUseExcerpt'
    | 'governanceStatus'
    | 'headline'
    | 'ontologyVerificationState'
    | 'outletId'
    | 'repositoryAnchorId'
    | 'sectionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestations: AttestationRecord.ObjectSet;
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly classifyingSection: $SingleLinkAccessor<Section>;
    readonly datomFacts: DatomLogEntry.ObjectSet;
    readonly publishingOutlet: $SingleLinkAccessor<NewsOutlet>;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AsOfTimestamp'
     */
    readonly asOfTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalLink'
     */
    readonly canonicalLink: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FairUseExcerpt'
     */
    readonly fairUseExcerpt: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Headline'
     */
    readonly headline: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutletId'
     */
    readonly outletId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectionId'
     */
    readonly sectionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MirroredArticle, MirroredArticle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MirroredArticle.Props = keyof MirroredArticle.Props,
  > = $Osdk.Instance<MirroredArticle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MirroredArticle.Props = keyof MirroredArticle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MirroredArticle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MirroredArticle';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MirroredArticle.ObjectSet;
    props: MirroredArticle.Props;
    linksType: MirroredArticle.Links;
    strictProps: MirroredArticle.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MirroredArticle';
    description: 'An append-only Datom-log entry mirroring a real-world news article: headline, canonical link, bounded fair-use excerpt, and outlet attribution.';
    displayName: 'Mirrored Article';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      attestations: $ObjectMetadata.Link<AttestationRecord, true>;
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      classifyingSection: $ObjectMetadata.Link<Section, false>;
      datomFacts: $ObjectMetadata.Link<DatomLogEntry, true>;
      publishingOutlet: $ObjectMetadata.Link<NewsOutlet, false>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AsOfTimestamp'
       */
      asOfTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalLink'
       */
      canonicalLink: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FairUseExcerpt'
       */
      fairUseExcerpt: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Headline'
       */
      headline: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutletId'
       */
      outletId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionId'
       */
      sectionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MirroredArticle';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MirroredArticle = {
  type: 'object',
  apiName: 'MirroredArticle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MirroredArticle',
  },
} satisfies MirroredArticle & { internalDoNotUseMetadata: { rid: string } } as MirroredArticle;

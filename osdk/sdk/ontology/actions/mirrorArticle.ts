import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mirrorArticle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    asOfTimestamp: {
      displayName: 'AsOfTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalLink: {
      displayName: 'CanonicalLink';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fairUseExcerpt: {
      displayName: 'FairUseExcerpt';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    headline: {
      displayName: 'Headline';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outletId: {
      displayName: 'OutletId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sectionId: {
      displayName: 'SectionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new MirroredArticle record by mirroring a real-world news article into the Datom log, capturing headline, canonical link, bounded fair-use excerpt, and outlet attribution.
   */
  export interface Params {
    readonly asOfTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalLink: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairUseExcerpt: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headline: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outletId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sectionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new MirroredArticle record by mirroring a real-world news article into the Datom log, capturing headline, canonical link, bounded fair-use excerpt, and outlet attribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mirrorArticle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mirrorArticle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new MirroredArticle record by mirroring a real-world news article into the Datom log, capturing headline, canonical link, bounded fair-use excerpt, and outlet attribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [asOfTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} canonicalLink
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fairUseExcerpt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} headline
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [outletId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sectionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface mirrorArticle extends ActionDefinition<mirrorArticle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mirrorArticle';
    description: 'Create a new MirroredArticle record by mirroring a real-world news article into the Datom log, capturing headline, canonical link, bounded fair-use excerpt, and outlet attribution.';
    displayName: 'Mirror Article';
    modifiedEntities: {
      MirroredArticle: {
        created: true;
        modified: false;
      };
    };
    parameters: mirrorArticle.ParamsDefinition;
    rid: 'ri.action.mirror-article';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mirror-article';

    signatures: mirrorArticle.Signatures;
  };
  apiName: 'mirrorArticle';
  type: 'action';
  unsanitizedApiName: 'mirror-article';
  osdkMetadata: typeof $osdkMetadata;
}

export const mirrorArticle: mirrorArticle = {
  apiName: 'mirrorArticle',
  type: 'action',
  unsanitizedApiName: 'mirror-article',
  osdkMetadata: $osdkMetadata,
};

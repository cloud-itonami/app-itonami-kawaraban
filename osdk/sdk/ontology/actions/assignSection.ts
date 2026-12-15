import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignSection {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Assign a section (面) classification to a mirrored article for surface-level categorization.
   */
  export interface Params {
    readonly asOfTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalLink: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairUseExcerpt: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headline: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a section (面) classification to a mirrored article for surface-level categorization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignSection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignSection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a section (面) classification to a mirrored article for surface-level categorization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [asOfTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} canonicalLink
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fairUseExcerpt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} headline
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignSection extends ActionDefinition<assignSection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignSection';
    description: 'Assign a section (面) classification to a mirrored article for surface-level categorization.';
    displayName: 'Assign Section';
    modifiedEntities: {
      MirroredArticle: {
        created: true;
        modified: false;
      };
    };
    parameters: assignSection.ParamsDefinition;
    rid: 'ri.action.assign-section';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-section';

    signatures: assignSection.Signatures;
  };
  apiName: 'assignSection';
  type: 'action';
  unsanitizedApiName: 'assign-section';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignSection: assignSection = {
  apiName: 'assignSection',
  type: 'action',
  unsanitizedApiName: 'assign-section',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace supersedeDatomEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isSuperseded: {
      displayName: 'IsSuperseded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    predicate: {
      displayName: 'Predicate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subject: {
      displayName: 'Subject';
      multiplicity: false;
      nullable: false;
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
    value: {
      displayName: 'Value';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a Datom log entry as superseded by a newer assertion, preserving the append-only as-of trail.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isSuperseded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly predicate: ActionParam.PrimitiveType<'string'>;

    readonly subject: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly value: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a Datom log entry as superseded by a newer assertion, preserving the append-only as-of trail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: supersedeDatomEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<supersedeDatomEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a Datom log entry as superseded by a newer assertion, preserving the append-only as-of trail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuperseded]
 * @param {ActionParam.PrimitiveType<"string">} predicate
 * @param {ActionParam.PrimitiveType<"string">} subject
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} value
 */
export interface supersedeDatomEntry extends ActionDefinition<supersedeDatomEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'supersedeDatomEntry';
    description: 'Mark a Datom log entry as superseded by a newer assertion, preserving the append-only as-of trail.';
    displayName: 'Supersede Datom Entry';
    modifiedEntities: {
      DatomEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: supersedeDatomEntry.ParamsDefinition;
    rid: 'ri.action.supersede-datom-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'supersede-datom-entry';

    signatures: supersedeDatomEntry.Signatures;
  };
  apiName: 'supersedeDatomEntry';
  type: 'action';
  unsanitizedApiName: 'supersede-datom-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const supersedeDatomEntry: supersedeDatomEntry = {
  apiName: 'supersedeDatomEntry',
  type: 'action',
  unsanitizedApiName: 'supersede-datom-entry',
  osdkMetadata: $osdkMetadata,
};

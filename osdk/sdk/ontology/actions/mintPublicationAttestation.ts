import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mintPublicationAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicKeyFingerprint: {
      displayName: 'PublicKeyFingerprint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signature: {
      displayName: 'Signature';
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
  };

  /**
   * Generate an Ed25519/CACAO-signed attestation certifying faithful ingestion of a mirrored article.
   */
  export interface Params {
    readonly attestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicKeyFingerprint: ActionParam.PrimitiveType<'string'>;

    readonly signature: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate an Ed25519/CACAO-signed attestation certifying faithful ingestion of a mirrored article.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mintPublicationAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mintPublicationAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate an Ed25519/CACAO-signed attestation certifying faithful ingestion of a mirrored article.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attestedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} publicKeyFingerprint
 * @param {ActionParam.PrimitiveType<"string">} signature
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface mintPublicationAttestation extends ActionDefinition<mintPublicationAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mintPublicationAttestation';
    description: 'Generate an Ed25519/CACAO-signed attestation certifying faithful ingestion of a mirrored article.';
    displayName: 'Mint Publication Attestation';
    modifiedEntities: {
      PublicationAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: mintPublicationAttestation.ParamsDefinition;
    rid: 'ri.action.mint-publication-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mint-publication-attestation';

    signatures: mintPublicationAttestation.Signatures;
  };
  apiName: 'mintPublicationAttestation';
  type: 'action';
  unsanitizedApiName: 'mint-publication-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const mintPublicationAttestation: mintPublicationAttestation = {
  apiName: 'mintPublicationAttestation',
  type: 'action',
  unsanitizedApiName: 'mint-publication-attestation',
  osdkMetadata: $osdkMetadata,
};

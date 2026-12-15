import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerNewsOutlet {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outletName: {
      displayName: 'OutletName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outletUrl: {
      displayName: 'OutletUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Register a new real-world media outlet into the Kawaraban mirror pipeline with its name, URL, and activation status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outletName: ActionParam.PrimitiveType<'string'>;

    readonly outletUrl: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new real-world media outlet into the Kawaraban mirror pipeline with its name, URL, and activation status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerNewsOutlet.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerNewsOutlet.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new real-world media outlet into the Kawaraban mirror pipeline with its name, URL, and activation status.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} outletName
 * @param {ActionParam.PrimitiveType<"string">} outletUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerNewsOutlet extends ActionDefinition<registerNewsOutlet.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerNewsOutlet';
    description: 'Register a new real-world media outlet into the Kawaraban mirror pipeline with its name, URL, and activation status.';
    displayName: 'Register News Outlet';
    modifiedEntities: {
      NewsOutlet: {
        created: true;
        modified: false;
      };
    };
    parameters: registerNewsOutlet.ParamsDefinition;
    rid: 'ri.action.register-news-outlet';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-news-outlet';

    signatures: registerNewsOutlet.Signatures;
  };
  apiName: 'registerNewsOutlet';
  type: 'action';
  unsanitizedApiName: 'register-news-outlet';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerNewsOutlet: registerNewsOutlet = {
  apiName: 'registerNewsOutlet',
  type: 'action',
  unsanitizedApiName: 'register-news-outlet',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateWireRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFlag: {
      displayName: 'ActiveFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    routeLabel: {
      displayName: 'RouteLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceActor: {
      displayName: 'SourceActor';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetActor: {
      displayName: 'TargetActor';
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
   * Activate or deactivate an actor-to-actor wire route in the Itonami operations plane, controlling whether kawaraban forwards attributed public events to the target actor.
   */
  export interface Params {
    readonly activeFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeLabel: ActionParam.PrimitiveType<'string'>;

    readonly sourceActor: ActionParam.PrimitiveType<'string'>;

    readonly targetActor: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate or deactivate an actor-to-actor wire route in the Itonami operations plane, controlling whether kawaraban forwards attributed public events to the target actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateWireRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateWireRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate or deactivate an actor-to-actor wire route in the Itonami operations plane, controlling whether kawaraban forwards attributed public events to the target actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeFlag]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} routeLabel
 * @param {ActionParam.PrimitiveType<"string">} sourceActor
 * @param {ActionParam.PrimitiveType<"string">} targetActor
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateWireRoute extends ActionDefinition<activateWireRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateWireRoute';
    description: 'Activate or deactivate an actor-to-actor wire route in the Itonami operations plane, controlling whether kawaraban forwards attributed public events to the target actor.';
    displayName: 'Activate Wire Route';
    modifiedEntities: {
      WireRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: activateWireRoute.ParamsDefinition;
    rid: 'ri.action.activate-wire-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-wire-route';

    signatures: activateWireRoute.Signatures;
  };
  apiName: 'activateWireRoute';
  type: 'action';
  unsanitizedApiName: 'activate-wire-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateWireRoute: activateWireRoute = {
  apiName: 'activateWireRoute',
  type: 'action',
  unsanitizedApiName: 'activate-wire-route',
  osdkMetadata: $osdkMetadata,
};

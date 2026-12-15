import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace routeActorWire {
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
    lastRoutedAt: {
      displayName: 'LastRoutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    wireProtocol: {
      displayName: 'WireProtocol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Route an attributed public event through an actor-to-actor wire, updating the last-routed timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRoutedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceActor: ActionParam.PrimitiveType<'string'>;

    readonly targetActor: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wireProtocol: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Route an attributed public event through an actor-to-actor wire, updating the last-routed timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: routeActorWire.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<routeActorWire.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Route an attributed public event through an actor-to-actor wire, updating the last-routed timestamp.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRoutedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceActor
 * @param {ActionParam.PrimitiveType<"string">} targetActor
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wireProtocol
 */
export interface routeActorWire extends ActionDefinition<routeActorWire.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'routeActorWire';
    description: 'Route an attributed public event through an actor-to-actor wire, updating the last-routed timestamp.';
    displayName: 'Route Actor Wire';
    modifiedEntities: {
      ActorWire: {
        created: true;
        modified: false;
      };
    };
    parameters: routeActorWire.ParamsDefinition;
    rid: 'ri.action.route-actor-wire';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'route-actor-wire';

    signatures: routeActorWire.Signatures;
  };
  apiName: 'routeActorWire';
  type: 'action';
  unsanitizedApiName: 'route-actor-wire';
  osdkMetadata: typeof $osdkMetadata;
}

export const routeActorWire: routeActorWire = {
  apiName: 'routeActorWire',
  type: 'action',
  unsanitizedApiName: 'route-actor-wire',
  osdkMetadata: $osdkMetadata,
};

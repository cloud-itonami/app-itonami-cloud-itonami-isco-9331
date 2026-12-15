import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logTripFareAndIncident {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureTimestamp: {
      displayName: 'DepartureTimestamp';
      multiplicity: false;
      nullable: true;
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
    incidentFlag: {
      displayName: 'IncidentFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    passengerCount: {
      displayName: 'PassengerCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    routeDescription: {
      displayName: 'RouteDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tripFare: {
      displayName: 'TripFare';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records a completed trip with fare, passenger count, and any incident flags for audit-ledger compliance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly passengerCount: ActionParam.PrimitiveType<'integer'>;

    readonly routeDescription: ActionParam.PrimitiveType<'string'>;

    readonly tripFare: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a completed trip with fare, passenger count, and any incident flags for audit-ledger compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logTripFareAndIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logTripFareAndIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a completed trip with fare, passenger count, and any incident flags for audit-ledger compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [departureTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [incidentFlag]
 * @param {ActionParam.PrimitiveType<"integer">} passengerCount
 * @param {ActionParam.PrimitiveType<"string">} routeDescription
 * @param {ActionParam.PrimitiveType<"double">} tripFare
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logTripFareAndIncident extends ActionDefinition<logTripFareAndIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logTripFareAndIncident';
    description: 'Records a completed trip with fare, passenger count, and any incident flags for audit-ledger compliance.';
    displayName: 'Log Trip Fare and Incident';
    modifiedEntities: {
      TripRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logTripFareAndIncident.ParamsDefinition;
    rid: 'ri.action.log-trip-fare-and-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-trip-fare-and-incident';

    signatures: logTripFareAndIncident.Signatures;
  };
  apiName: 'logTripFareAndIncident';
  type: 'action';
  unsanitizedApiName: 'log-trip-fare-and-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const logTripFareAndIncident: logTripFareAndIncident = {
  apiName: 'logTripFareAndIncident',
  type: 'action',
  unsanitizedApiName: 'log-trip-fare-and-incident',
  osdkMetadata: $osdkMetadata,
};

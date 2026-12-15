import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDriverRosterEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    availabilityStatus: {
      displayName: 'AvailabilityStatus';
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
    driverName: {
      displayName: 'DriverName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    licenseCategory: {
      displayName: 'LicenseCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: true;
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
    yearsOfService: {
      displayName: 'YearsOfService';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Registers a new hand/pedal vehicle driver into the dispatch roster with license and availability details.
   */
  export interface Params {
    readonly availabilityStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly driverName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseCategory: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yearsOfService?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new hand/pedal vehicle driver into the dispatch roster with license and availability details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDriverRosterEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDriverRosterEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new hand/pedal vehicle driver into the dispatch roster with license and availability details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} availabilityStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} driverName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} licenseCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [yearsOfService]
 */
export interface registerDriverRosterEntry extends ActionDefinition<registerDriverRosterEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDriverRosterEntry';
    description: 'Registers a new hand/pedal vehicle driver into the dispatch roster with license and availability details.';
    displayName: 'Register Driver Roster Entry';
    modifiedEntities: {
      DriverRoster: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDriverRosterEntry.ParamsDefinition;
    rid: 'ri.action.register-driver-roster-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-driver-roster-entry';

    signatures: registerDriverRosterEntry.Signatures;
  };
  apiName: 'registerDriverRosterEntry';
  type: 'action';
  unsanitizedApiName: 'register-driver-roster-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDriverRosterEntry: registerDriverRosterEntry = {
  apiName: 'registerDriverRosterEntry',
  type: 'action',
  unsanitizedApiName: 'register-driver-roster-entry',
  osdkMetadata: $osdkMetadata,
};

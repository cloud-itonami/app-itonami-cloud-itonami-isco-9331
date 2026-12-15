import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace surfaceSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernDescription: {
      displayName: 'ConcernDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concernSeverity: {
      displayName: 'ConcernSeverity';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportedTimestamp: {
      displayName: 'ReportedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolutionTimestamp: {
      displayName: 'ResolutionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: false;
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
   * Creates a new safety concern record from a driver or automated sensor, routed to governor review.
   */
  export interface Params {
    readonly concernDescription: ActionParam.PrimitiveType<'string'>;

    readonly concernSeverity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolutionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolved: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new safety concern record from a driver or automated sensor, routed to governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: surfaceSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<surfaceSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new safety concern record from a driver or automated sensor, routed to governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernDescription
 * @param {ActionParam.PrimitiveType<"string">} concernSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} resolved
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface surfaceSafetyConcern extends ActionDefinition<surfaceSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'surfaceSafetyConcern';
    description: 'Creates a new safety concern record from a driver or automated sensor, routed to governor review.';
    displayName: 'Surface Safety Concern';
    modifiedEntities: {
      SafetyConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: surfaceSafetyConcern.ParamsDefinition;
    rid: 'ri.action.surface-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'surface-safety-concern';

    signatures: surfaceSafetyConcern.Signatures;
  };
  apiName: 'surfaceSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'surface-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const surfaceSafetyConcern: surfaceSafetyConcern = {
  apiName: 'surfaceSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'surface-safety-concern',
  osdkMetadata: $osdkMetadata,
};

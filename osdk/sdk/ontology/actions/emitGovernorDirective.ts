import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitGovernorDirective {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    binding: {
      displayName: 'Binding';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    directiveRationale: {
      displayName: 'DirectiveRationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    directiveType: {
      displayName: 'DirectiveType';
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
    expiryTimestamp: {
      displayName: 'ExpiryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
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
  };

  /**
   * Issues a binding or advisory directive from the HandPedalDispatchGovernor to constrain actor behavior.
   */
  export interface Params {
    readonly binding: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly directiveRationale: ActionParam.PrimitiveType<'string'>;

    readonly directiveType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a binding or advisory directive from the HandPedalDispatchGovernor to constrain actor behavior.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitGovernorDirective.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitGovernorDirective.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a binding or advisory directive from the HandPedalDispatchGovernor to constrain actor behavior.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} binding
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} directiveRationale
 * @param {ActionParam.PrimitiveType<"string">} directiveType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitGovernorDirective extends ActionDefinition<emitGovernorDirective.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitGovernorDirective';
    description: 'Issues a binding or advisory directive from the HandPedalDispatchGovernor to constrain actor behavior.';
    displayName: 'Emit Governor Directive';
    modifiedEntities: {
      GovernorDirective: {
        created: true;
        modified: false;
      };
    };
    parameters: emitGovernorDirective.ParamsDefinition;
    rid: 'ri.action.emit-governor-directive';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-governor-directive';

    signatures: emitGovernorDirective.Signatures;
  };
  apiName: 'emitGovernorDirective';
  type: 'action';
  unsanitizedApiName: 'emit-governor-directive';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitGovernorDirective: emitGovernorDirective = {
  apiName: 'emitGovernorDirective',
  type: 'action',
  unsanitizedApiName: 'emit-governor-directive',
  osdkMetadata: $osdkMetadata,
};

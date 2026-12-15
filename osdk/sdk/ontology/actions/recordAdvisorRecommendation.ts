import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAdvisorRecommendation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptedByGovernor: {
      displayName: 'AcceptedByGovernor';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    generatedTimestamp: {
      displayName: 'GeneratedTimestamp';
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
    recommendationText: {
      displayName: 'RecommendationText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendationType: {
      displayName: 'RecommendationType';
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
   * Logs a dispatch recommendation from the advisor with confidence scoring for governor review.
   */
  export interface Params {
    readonly acceptedByGovernor?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recommendationText: ActionParam.PrimitiveType<'string'>;

    readonly recommendationType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a dispatch recommendation from the advisor with confidence scoring for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAdvisorRecommendation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAdvisorRecommendation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a dispatch recommendation from the advisor with confidence scoring for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [acceptedByGovernor]
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recommendationText
 * @param {ActionParam.PrimitiveType<"string">} recommendationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAdvisorRecommendation extends ActionDefinition<recordAdvisorRecommendation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAdvisorRecommendation';
    description: 'Logs a dispatch recommendation from the advisor with confidence scoring for governor review.';
    displayName: 'Record Advisor Recommendation';
    modifiedEntities: {
      DispatchAdvisorLog: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAdvisorRecommendation.ParamsDefinition;
    rid: 'ri.action.record-advisor-recommendation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-advisor-recommendation';

    signatures: recordAdvisorRecommendation.Signatures;
  };
  apiName: 'recordAdvisorRecommendation';
  type: 'action';
  unsanitizedApiName: 'record-advisor-recommendation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAdvisorRecommendation: recordAdvisorRecommendation = {
  apiName: 'recordAdvisorRecommendation',
  type: 'action',
  unsanitizedApiName: 'record-advisor-recommendation',
  osdkMetadata: $osdkMetadata,
};

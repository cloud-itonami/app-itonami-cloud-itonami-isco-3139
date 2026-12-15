import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagAnomalousCondition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledgedAt: {
      displayName: 'AcknowledgedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagId: {
      displayName: 'FlagId';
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
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    technicianId: {
      displayName: 'TechnicianId';
      multiplicity: false;
      nullable: true;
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
   * Creates a new anomaly flag when telemetry deviates from expected parameters, gated by the governor policy.
   */
  export interface Params {
    readonly acknowledgedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly raisedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly readingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly technicianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new anomaly flag when telemetry deviates from expected parameters, gated by the governor policy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagAnomalousCondition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagAnomalousCondition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new anomaly flag when telemetry deviates from expected parameters, gated by the governor policy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [acknowledgedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAcknowledged]
 * @param {ActionParam.PrimitiveType<"timestamp">} raisedAt
 * @param {ActionParam.PrimitiveType<"string">} [readingId]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"string">} [technicianId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagAnomalousCondition extends ActionDefinition<flagAnomalousCondition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagAnomalousCondition';
    description: 'Creates a new anomaly flag when telemetry deviates from expected parameters, gated by the governor policy.';
    displayName: 'Flag Anomalous Condition';
    modifiedEntities: {
      AnomalousConditionFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: flagAnomalousCondition.ParamsDefinition;
    rid: 'ri.action.flag-anomalous-condition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-anomalous-condition';

    signatures: flagAnomalousCondition.Signatures;
  };
  apiName: 'flagAnomalousCondition';
  type: 'action';
  unsanitizedApiName: 'flag-anomalous-condition';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagAnomalousCondition: flagAnomalousCondition = {
  apiName: 'flagAnomalousCondition',
  type: 'action',
  unsanitizedApiName: 'flag-anomalous-condition',
  osdkMetadata: $osdkMetadata,
};

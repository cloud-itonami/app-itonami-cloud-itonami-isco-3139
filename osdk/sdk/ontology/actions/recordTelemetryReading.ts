import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTelemetryReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAnomalous: {
      displayName: 'IsAnomalous';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorTag: {
      displayName: 'SensorTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Ingests a new sensor measurement from the monitoring robot into the operational logging stream.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnomalous?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly readingId: ActionParam.PrimitiveType<'string'>;

    readonly sensorTag: ActionParam.PrimitiveType<'string'>;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new sensor measurement from the monitoring robot into the operational logging stream.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTelemetryReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTelemetryReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new sensor measurement from the monitoring robot into the operational logging stream.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnomalous]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} readingId
 * @param {ActionParam.PrimitiveType<"string">} sensorTag
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTelemetryReading extends ActionDefinition<recordTelemetryReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTelemetryReading';
    description: 'Ingests a new sensor measurement from the monitoring robot into the operational logging stream.';
    displayName: 'Record Telemetry Reading';
    modifiedEntities: {
      TelemetryReading: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTelemetryReading.ParamsDefinition;
    rid: 'ri.action.record-telemetry-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-telemetry-reading';

    signatures: recordTelemetryReading.Signatures;
  };
  apiName: 'recordTelemetryReading';
  type: 'action';
  unsanitizedApiName: 'record-telemetry-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTelemetryReading: recordTelemetryReading = {
  apiName: 'recordTelemetryReading',
  type: 'action',
  unsanitizedApiName: 'record-telemetry-reading',
  osdkMetadata: $osdkMetadata,
};

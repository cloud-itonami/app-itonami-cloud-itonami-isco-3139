import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleMaintenanceTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedDate: {
      displayName: 'CompletedDate';
      multiplicity: false;
      nullable: false;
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskTitle: {
      displayName: 'TaskTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates or updates a maintenance task with a scheduled date and priority for a process control technician.
   */
  export interface Params {
    readonly completedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly taskTitle: ActionParam.PrimitiveType<'string'>;

    readonly technicianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a maintenance task with a scheduled date and priority for a process control technician.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleMaintenanceTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleMaintenanceTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a maintenance task with a scheduled date and priority for a process control technician.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"integer">} [priority]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"string">} taskTitle
 * @param {ActionParam.PrimitiveType<"string">} [technicianId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleMaintenanceTask extends ActionDefinition<scheduleMaintenanceTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleMaintenanceTask';
    description: 'Creates or updates a maintenance task with a scheduled date and priority for a process control technician.';
    displayName: 'Schedule Maintenance Task';
    modifiedEntities: {
      MaintenanceTask: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleMaintenanceTask.ParamsDefinition;
    rid: 'ri.action.schedule-maintenance-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-maintenance-task';

    signatures: scheduleMaintenanceTask.Signatures;
  };
  apiName: 'scheduleMaintenanceTask';
  type: 'action';
  unsanitizedApiName: 'schedule-maintenance-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleMaintenanceTask: scheduleMaintenanceTask = {
  apiName: 'scheduleMaintenanceTask',
  type: 'action',
  unsanitizedApiName: 'schedule-maintenance-task',
  osdkMetadata: $osdkMetadata,
};

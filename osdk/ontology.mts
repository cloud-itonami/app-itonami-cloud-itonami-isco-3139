import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3139 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTelemetryReading = defineObject({
  apiName: "TelemetryReading",
  displayName: "Telemetry Reading",
  pluralDisplayName: "Telemetry Readings",
  description: "A single sensor or process measurement captured by the monitoring robot during routine operational logging.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    sensorTag: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    isAnomalous: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceTask = defineObject({
  apiName: "MaintenanceTask",
  displayName: "Maintenance Task",
  pluralDisplayName: "Maintenance Tasks",
  description: "A scheduled or ad-hoc maintenance activity tracked for a process control technician's coordination workflow.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskTitle: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    priority: int(),
    isCompleted: bool(),
    technicianId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnomalousConditionFlag = defineObject({
  apiName: "AnomalousConditionFlag",
  displayName: "Anomalous Condition Flag",
  pluralDisplayName: "Anomalous Condition Flags",
  description: "A flag raised by the governor-gated actor when telemetry deviates from expected operating parameters.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    severityLevel: int(),
    description: str(),
    raisedAt: ts(),
    acknowledgedAt: ts(),
    isAcknowledged: bool(),
    readingId: str(),
    technicianId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessControlTechnician = defineObject({
  apiName: "ProcessControlTechnician",
  displayName: "Process Control Technician",
  pluralDisplayName: "Process Control Technicians",
  description: "The human operator responsible for reviewing telemetry, managing maintenance tasks, and responding to anomaly flags.",
  primaryKeyPropertyApiName: "technicianId",
  titlePropertyApiName: "technicianId",
  implementsInterfaces: interfaceMapping,
  properties: {
    technicianId: str(),
    displayName: str(),
    iscoCode: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the governor actor to gate actions and ensure safe back-office coordination boundaries.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    policyType: str(),
    isActive: bool(),
    enforcedSince: ts(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a governance-gated action or state transition in the coordination workflow.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isVerified: bool(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTechnicianAssignedTasks = defineLink({
  apiName: "technicianAssignedTasks",
  one: {
    object: objProcessControlTechnician,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceTask,
    metadata: {
      apiName: "assignedTechnician",
      displayName: "assignedTechnician",
      pluralDisplayName: "assignedTechnician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "technicianId",
});

export const linkTelemetryTriggeredFlags = defineLink({
  apiName: "telemetryTriggeredFlags",
  one: {
    object: objTelemetryReading,
    metadata: {
      apiName: "triggeredFlags",
      displayName: "triggeredFlags",
      pluralDisplayName: "triggeredFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalousConditionFlag,
    metadata: {
      apiName: "triggeringReading",
      displayName: "triggeringReading",
      pluralDisplayName: "triggeringReading",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "readingId",
});

export const linkGovernorEnforcesPolicies = defineLink({
  apiName: "governorEnforcesPolicies",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "enforcedEntries",
      displayName: "enforcedEntries",
      pluralDisplayName: "enforcedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "enforcingPolicy",
      displayName: "enforcingPolicy",
      pluralDisplayName: "enforcingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkTechnicianAcknowledgesFlags = defineLink({
  apiName: "technicianAcknowledgesFlags",
  one: {
    object: objProcessControlTechnician,
    metadata: {
      apiName: "acknowledgedFlags",
      displayName: "acknowledgedFlags",
      pluralDisplayName: "acknowledgedFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalousConditionFlag,
    metadata: {
      apiName: "acknowledgingTechnician",
      displayName: "acknowledgingTechnician",
      pluralDisplayName: "acknowledgingTechnician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "technicianId",
});

export const linkMaintenanceTaskLinkedToReading = defineLink({
  apiName: "maintenanceTaskLinkedToReading",
  one: {
    object: objMaintenanceTask,
    metadata: {
      apiName: "linkedReadings",
      displayName: "linkedReadings",
      pluralDisplayName: "linkedReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryReading,
    metadata: {
      apiName: "linkedTask",
      displayName: "linkedTask",
      pluralDisplayName: "linkedTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const actionFlagAnomalousCondition = defineCreateObjectAction({
  objectType: objAnomalousConditionFlag,
  apiName: "flag-anomalous-condition",
  displayName: "Flag Anomalous Condition",
  description: "Creates a new anomaly flag when telemetry deviates from expected parameters, gated by the governor policy.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severityLevel: reqInt(),
    description: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeAnomalyFlag = defineCreateObjectAction({
  objectType: objAnomalousConditionFlag,
  apiName: "acknowledge-anomaly-flag",
  displayName: "Acknowledge Anomaly Flag",
  description: "Marks an anomaly flag as acknowledged by the assigned technician, recording the acknowledgment timestamp.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severityLevel: reqInt(),
    description: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenanceTask = defineCreateObjectAction({
  objectType: objMaintenanceTask,
  apiName: "schedule-maintenance-task",
  displayName: "Schedule Maintenance Task",
  description: "Creates or updates a maintenance task with a scheduled date and priority for a process control technician.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskTitle: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMaintenanceTask = defineCreateObjectAction({
  objectType: objMaintenanceTask,
  apiName: "complete-maintenance-task",
  displayName: "Complete Maintenance Task",
  description: "Marks a maintenance task as completed and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskTitle: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTelemetryReading = defineCreateObjectAction({
  objectType: objTelemetryReading,
  apiName: "record-telemetry-reading",
  displayName: "Record Telemetry Reading",
  description: "Ingests a new sensor measurement from the monitoring robot into the operational logging stream.",
  status: "active",
  parameterConfiguration: {
    readingId: reqStr(),
    sensorTag: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables or disables a governor policy rule to enforce back-office coordination boundaries.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    policyType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

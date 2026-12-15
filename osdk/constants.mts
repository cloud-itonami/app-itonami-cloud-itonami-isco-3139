export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3139" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-313-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.processcontroltechniciancoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3139" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-3139 Process Control Technician Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for back-office coordination of process control technician operations including telemetry monitoring, maintenance scheduling, and anomalous-condition flagging under a governor-gated actor mod" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/process-control-technician-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TelemetryReading": "readingId",
  "MaintenanceTask": "taskId",
  "AnomalousConditionFlag": "flagId",
  "ProcessControlTechnician": "technicianId",
  "GovernorPolicy": "policyId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "flag-anomalous-condition": {
    "objectType": "AnomalousConditionFlag",
    "primaryKey": "flagId"
  },
  "acknowledge-anomaly-flag": {
    "objectType": "AnomalousConditionFlag",
    "primaryKey": "flagId"
  },
  "schedule-maintenance-task": {
    "objectType": "MaintenanceTask",
    "primaryKey": "taskId"
  },
  "complete-maintenance-task": {
    "objectType": "MaintenanceTask",
    "primaryKey": "taskId"
  },
  "record-telemetry-reading": {
    "objectType": "TelemetryReading",
    "primaryKey": "readingId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9331" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-933-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.handpedalvehicledispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9331" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hand & Pedal Vehicle Dispatch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 9331 hand/pedal vehicle dispatch coordination, covering driver rosters, trip logging, safety concerns, and maintenance orders." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hand-pedal-vehicle-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DriverRoster": "entityId",
  "TripRecord": "entityId",
  "SafetyConcern": "entityId",
  "MaintenanceOrder": "entityId",
  "GovernorDirective": "entityId",
  "DispatchAdvisorLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-driver-roster-entry": {
    "objectType": "DriverRoster",
    "primaryKey": "entityId"
  },
  "log-trip-fare-and-incident": {
    "objectType": "TripRecord",
    "primaryKey": "entityId"
  },
  "surface-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "issue-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "emit-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  },
  "record-advisor-recommendation": {
    "objectType": "DispatchAdvisorLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

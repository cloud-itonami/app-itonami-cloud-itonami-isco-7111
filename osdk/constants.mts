export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7111" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-711-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.housebuildersitecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7111" as const;
export const ONTOLOGY_DISPLAY_NAME = "House Builder Site Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7111 house-building job-site scheduling, crew management, and supply coordination governed by a governor-gated actor pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/house-builder-site-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HouseBuilderCrew": "entityId",
  "JobSite": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "WorkerSafetyRecord": "entityId",
  "HousingContinuityPlan": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-crew": {
    "objectType": "HouseBuilderCrew",
    "primaryKey": "entityId"
  },
  "approve-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "escalate-safety-event": {
    "objectType": "WorkerSafetyRecord",
    "primaryKey": "entityId"
  },
  "commit-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "activate-continuity-plan": {
    "objectType": "HousingContinuityPlan",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

export const REPO_FULL_NAME = "kotoba-lang/sahai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-sahai-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.sahaileaseplacement" as const;
export const ONTOLOGY_API_NAME = "kotobaLangSahai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sahai Lease Placement Ontology" as const;
export const ONTOLOGY_SUMMARY = "Durable T6 placement ontology for multi-tenant Kotoba tenders, covering leases, budgets, checkpoints, epoch fencing, and audit records." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "sahaiLeasePlacementToRepositoryAnchor",
    "fromObject": "SahaiLease",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "sahaiLeasePlacementToCanonicalParent",
    "fromObject": "SahaiLease",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/sahai-lease-placement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SahaiLease": "entityId",
  "SahaiCheckpoint": "entityId",
  "SahaiFenceEpoch": "entityId",
  "SahaiAuditRecord": "entityId",
  "SahaiTenderBridge": "entityId",
  "SahaiFleetProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sahai-issue-lease": {
    "objectType": "SahaiLease",
    "primaryKey": "entityId"
  },
  "sahai-write-checkpoint": {
    "objectType": "SahaiCheckpoint",
    "primaryKey": "entityId"
  },
  "sahai-advance-fence-epoch": {
    "objectType": "SahaiFenceEpoch",
    "primaryKey": "entityId"
  },
  "sahai-record-audit-event": {
    "objectType": "SahaiAuditRecord",
    "primaryKey": "entityId"
  },
  "sahai-attempt-tender-placement": {
    "objectType": "SahaiTenderBridge",
    "primaryKey": "entityId"
  },
  "sahai-update-fleet-profile": {
    "objectType": "SahaiFleetProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

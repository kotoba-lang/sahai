import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSahaiLease = defineObject({
  apiName: "SahaiLease",
  displayName: "Sahai Lease",
  pluralDisplayName: "Sahai Leases",
  description: "A bounded multi-tenant lease record that governs where and when a guest run is attempted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenantId: str(),
    placementSlot: str(),
    budgetCeiling: dbl(),
    budgetConsumed: dbl(),
    leaseEpoch: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSahaiCheckpoint = defineObject({
  apiName: "SahaiCheckpoint",
  displayName: "Sahai Checkpoint",
  pluralDisplayName: "Sahai Checkpoints",
  description: "A durable checkpoint record capturing lease state at a specific epoch for recovery purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leaseEntityId: str(),
    checkpointEpoch: int(),
    storageBackend: str(),
    payloadSizeBytes: int(),
    isRecoverable: bool(),
    writtenAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSahaiFenceEpoch = defineObject({
  apiName: "SahaiFenceEpoch",
  displayName: "Sahai Fence Epoch",
  pluralDisplayName: "Sahai Fence Epochs",
  description: "An epoch fencing record used for shared-store epoch validation without Raft or Paxos consensus.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentEpoch: int(),
    fenceToken: str(),
    isSealed: bool(),
    sealedAt: ts(),
    lastAdvanceAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSahaiAuditRecord = defineObject({
  apiName: "SahaiAuditRecord",
  displayName: "Sahai Audit Record",
  pluralDisplayName: "Sahai Audit Records",
  description: "An immutable audit trail entry recording placement decisions, budget changes, and recovery events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    relatedEntityId: str(),
    detailPayload: str(),
    occurredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSahaiTenderBridge = defineObject({
  apiName: "SahaiTenderBridge",
  displayName: "Sahai Tender Bridge",
  pluralDisplayName: "Sahai Tender Bridges",
  description: "A placement-to-tender bridge record that connects a Sahai lease to a Kotoba tender execution attempt.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leaseEntityId: str(),
    tenderId: str(),
    r3AcceptanceGate: bool(),
    attemptCount: int(),
    lastAttemptAt: ts(),
    isTerminal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSahaiFleetProfile = defineObject({
  apiName: "SahaiFleetProfile",
  displayName: "Sahai Fleet Profile",
  pluralDisplayName: "Sahai Fleet Profiles",
  description: "A fleet-level configuration profile defining operational parameters for the Sahai placement system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    maxConcurrentLeases: int(),
    defaultBudgetCeiling: dbl(),
    fencingEnabled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLeaseHasCheckpoint = defineLink({
  apiName: "leaseHasCheckpoint",
  one: {
    object: objSahaiLease,
    metadata: {
      apiName: "checkpoints",
      displayName: "checkpoints",
      pluralDisplayName: "checkpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSahaiCheckpoint,
    metadata: {
      apiName: "lease",
      displayName: "lease",
      pluralDisplayName: "lease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLeaseBridgedToTender = defineLink({
  apiName: "leaseBridgedToTender",
  one: {
    object: objSahaiLease,
    metadata: {
      apiName: "tenderBridges",
      displayName: "tenderBridges",
      pluralDisplayName: "tenderBridges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSahaiTenderBridge,
    metadata: {
      apiName: "lease",
      displayName: "lease",
      pluralDisplayName: "lease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckpointRecordedInAudit = defineLink({
  apiName: "checkpointRecordedInAudit",
  one: {
    object: objSahaiCheckpoint,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSahaiAuditRecord,
    metadata: {
      apiName: "checkpoint",
      displayName: "checkpoint",
      pluralDisplayName: "checkpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFenceEpochGovernsLease = defineLink({
  apiName: "fenceEpochGovernsLease",
  one: {
    object: objSahaiFenceEpoch,
    metadata: {
      apiName: "governedLeases",
      displayName: "governedLeases",
      pluralDisplayName: "governedLeases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSahaiLease,
    metadata: {
      apiName: "fenceEpoch",
      displayName: "fenceEpoch",
      pluralDisplayName: "fenceEpoch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFleetProfileConfiguresLease = defineLink({
  apiName: "fleetProfileConfiguresLease",
  one: {
    object: objSahaiFleetProfile,
    metadata: {
      apiName: "configuredLeases",
      displayName: "configuredLeases",
      pluralDisplayName: "configuredLeases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSahaiLease,
    metadata: {
      apiName: "fleetProfile",
      displayName: "fleetProfile",
      pluralDisplayName: "fleetProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sahaiLeasePlacementToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sahaiLeasePlacementGovernedRecords",
      displayName: "sahaiLeasePlacementGovernedRecords",
      pluralDisplayName: "sahaiLeasePlacementGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSahaiLease,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sahaiLeasePlacementToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sahaiLeasePlacementDomainItems",
      displayName: "sahaiLeasePlacementDomainItems",
      pluralDisplayName: "sahaiLeasePlacementDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSahaiLease,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSahaiIssueLease = defineCreateObjectAction({
  objectType: objSahaiLease,
  apiName: "sahai-issue-lease",
  displayName: "Issue Lease",
  description: "Creates a new SahaiLease record with tenant assignment, budget ceiling, and initial epoch fencing validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tenantId: reqStr(),
    placementSlot: reqStr(),
    budgetCeiling: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSahaiWriteCheckpoint = defineCreateObjectAction({
  objectType: objSahaiCheckpoint,
  apiName: "sahai-write-checkpoint",
  displayName: "Write Checkpoint",
  description: "Persists a durable checkpoint for a lease at the current epoch, selecting the appropriate storage backend.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    leaseEntityId: reqStr(),
    checkpointEpoch: reqInt(),
    storageBackend: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSahaiAdvanceFenceEpoch = defineCreateObjectAction({
  objectType: objSahaiFenceEpoch,
  apiName: "sahai-advance-fence-epoch",
  displayName: "Advance Fence Epoch",
  description: "Advances the shared-store epoch number and issues a new fence token, invalidating prior epoch holders.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentEpoch: reqInt(),
    fenceToken: reqStr(),
    isSealed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSahaiRecordAuditEvent = defineCreateObjectAction({
  objectType: objSahaiAuditRecord,
  apiName: "sahai-record-audit-event",
  displayName: "Record Audit Event",
  description: "Appends an immutable audit record capturing a placement decision, budget change, or recovery event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    relatedEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSahaiAttemptTenderPlacement = defineCreateObjectAction({
  objectType: objSahaiTenderBridge,
  apiName: "sahai-attempt-tender-placement",
  displayName: "Attempt Tender Placement",
  description: "Initiates a placement attempt from a lease to a Kotoba tender, evaluating the R3 acceptance gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    leaseEntityId: reqStr(),
    tenderId: reqStr(),
    r3AcceptanceGate: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSahaiUpdateFleetProfile = defineCreateObjectAction({
  objectType: objSahaiFleetProfile,
  apiName: "sahai-update-fleet-profile",
  displayName: "Update Fleet Profile",
  description: "Modifies operational parameters of a fleet profile including max concurrent leases and default budget ceiling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    maxConcurrentLeases: reqInt(),
    defaultBudgetCeiling: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

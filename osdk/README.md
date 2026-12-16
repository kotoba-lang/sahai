<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/sahai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-sahai-v1`
- **Display Name**: Sahai Lease Placement Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sahaiLeasePlacementToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sahaiLeasePlacementToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SahaiLease` (PK: `entityId`) — A bounded multi-tenant lease record that governs where and when a guest run is attempted.
- `SahaiCheckpoint` (PK: `entityId`) — A durable checkpoint record capturing lease state at a specific epoch for recovery purposes.
- `SahaiFenceEpoch` (PK: `entityId`) — An epoch fencing record used for shared-store epoch validation without Raft or Paxos consensus.
- `SahaiAuditRecord` (PK: `entityId`) — An immutable audit trail entry recording placement decisions, budget changes, and recovery events.
- `SahaiTenderBridge` (PK: `entityId`) — A placement-to-tender bridge record that connects a Sahai lease to a Kotoba tender execution attempt.
- `SahaiFleetProfile` (PK: `entityId`) — A fleet-level configuration profile defining operational parameters for the Sahai placement system.

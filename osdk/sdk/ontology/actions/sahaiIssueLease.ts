import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sahaiIssueLease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetCeiling: {
      displayName: 'BudgetCeiling';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    budgetConsumed: {
      displayName: 'BudgetConsumed';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    leaseEpoch: {
      displayName: 'LeaseEpoch';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    placementSlot: {
      displayName: 'PlacementSlot';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenantId: {
      displayName: 'TenantId';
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
   * Creates a new SahaiLease record with tenant assignment, budget ceiling, and initial epoch fencing validation.
   */
  export interface Params {
    readonly budgetCeiling: ActionParam.PrimitiveType<'double'>;

    readonly budgetConsumed?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leaseEpoch?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly placementSlot: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenantId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new SahaiLease record with tenant assignment, budget ceiling, and initial epoch fencing validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sahaiIssueLease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sahaiIssueLease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new SahaiLease record with tenant assignment, budget ceiling, and initial epoch fencing validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} budgetCeiling
 * @param {ActionParam.PrimitiveType<"double">} [budgetConsumed]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [leaseEpoch]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} placementSlot
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} tenantId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sahaiIssueLease extends ActionDefinition<sahaiIssueLease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sahaiIssueLease';
    description: 'Creates a new SahaiLease record with tenant assignment, budget ceiling, and initial epoch fencing validation.';
    displayName: 'Issue Lease';
    modifiedEntities: {
      SahaiLease: {
        created: true;
        modified: false;
      };
    };
    parameters: sahaiIssueLease.ParamsDefinition;
    rid: 'ri.action.sahai-issue-lease';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sahai-issue-lease';

    signatures: sahaiIssueLease.Signatures;
  };
  apiName: 'sahaiIssueLease';
  type: 'action';
  unsanitizedApiName: 'sahai-issue-lease';
  osdkMetadata: typeof $osdkMetadata;
}

export const sahaiIssueLease: sahaiIssueLease = {
  apiName: 'sahaiIssueLease',
  type: 'action',
  unsanitizedApiName: 'sahai-issue-lease',
  osdkMetadata: $osdkMetadata,
};

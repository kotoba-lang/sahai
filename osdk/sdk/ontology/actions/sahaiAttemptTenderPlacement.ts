import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sahaiAttemptTenderPlacement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attemptCount: {
      displayName: 'AttemptCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isTerminal: {
      displayName: 'IsTerminal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAttemptAt: {
      displayName: 'LastAttemptAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    leaseEntityId: {
      displayName: 'LeaseEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    r3AcceptanceGate: {
      displayName: 'R3AcceptanceGate';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenderId: {
      displayName: 'TenderId';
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
   * Initiates a placement attempt from a lease to a Kotoba tender, evaluating the R3 acceptance gate.
   */
  export interface Params {
    readonly attemptCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTerminal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAttemptAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly leaseEntityId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly r3AcceptanceGate: ActionParam.PrimitiveType<'boolean'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenderId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a placement attempt from a lease to a Kotoba tender, evaluating the R3 acceptance gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sahaiAttemptTenderPlacement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sahaiAttemptTenderPlacement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a placement attempt from a lease to a Kotoba tender, evaluating the R3 acceptance gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [attemptCount]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTerminal]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAttemptAt]
 * @param {ActionParam.PrimitiveType<"string">} leaseEntityId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} r3AcceptanceGate
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} tenderId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sahaiAttemptTenderPlacement extends ActionDefinition<sahaiAttemptTenderPlacement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sahaiAttemptTenderPlacement';
    description: 'Initiates a placement attempt from a lease to a Kotoba tender, evaluating the R3 acceptance gate.';
    displayName: 'Attempt Tender Placement';
    modifiedEntities: {
      SahaiTenderBridge: {
        created: true;
        modified: false;
      };
    };
    parameters: sahaiAttemptTenderPlacement.ParamsDefinition;
    rid: 'ri.action.sahai-attempt-tender-placement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sahai-attempt-tender-placement';

    signatures: sahaiAttemptTenderPlacement.Signatures;
  };
  apiName: 'sahaiAttemptTenderPlacement';
  type: 'action';
  unsanitizedApiName: 'sahai-attempt-tender-placement';
  osdkMetadata: typeof $osdkMetadata;
}

export const sahaiAttemptTenderPlacement: sahaiAttemptTenderPlacement = {
  apiName: 'sahaiAttemptTenderPlacement',
  type: 'action',
  unsanitizedApiName: 'sahai-attempt-tender-placement',
  osdkMetadata: $osdkMetadata,
};

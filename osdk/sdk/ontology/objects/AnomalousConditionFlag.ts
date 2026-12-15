import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TelemetryReading } from './TelemetryReading.js';
import type { ProcessControlTechnician } from './ProcessControlTechnician.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AnomalousConditionFlag {
  export type PropertyKeys =
    | 'acknowledgedAt'
    | 'createdAt'
    | 'description'
    | 'egressPermitted'
    | 'executionMode'
    | 'flagId'
    | 'governanceStatus'
    | 'isAcknowledged'
    | 'raisedAt'
    | 'readingId'
    | 'severityLevel'
    | 'technicianId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly acknowledgingTechnician: $SingleLinkAccessor<ProcessControlTechnician>;
    readonly triggeringReading: $SingleLinkAccessor<TelemetryReading>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcknowledgedAt'
     */
    readonly acknowledgedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Description'
     */
    readonly description: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlagId'
     */
    readonly flagId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAcknowledged'
     */
    readonly isAcknowledged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RaisedAt'
     */
    readonly raisedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReadingId'
     */
    readonly readingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TechnicianId'
     */
    readonly technicianId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AnomalousConditionFlag, AnomalousConditionFlag.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AnomalousConditionFlag.Props = keyof AnomalousConditionFlag.Props,
  > = $Osdk.Instance<AnomalousConditionFlag, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AnomalousConditionFlag.Props = keyof AnomalousConditionFlag.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AnomalousConditionFlag extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AnomalousConditionFlag';
  primaryKeyApiName: 'flagId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AnomalousConditionFlag.ObjectSet;
    props: AnomalousConditionFlag.Props;
    linksType: AnomalousConditionFlag.Links;
    strictProps: AnomalousConditionFlag.StrictProps;
    requiredProps: 'flagId';
    apiName: 'AnomalousConditionFlag';
    description: 'A flag raised by the governor-gated actor when telemetry deviates from expected operating parameters.';
    displayName: 'Anomalous Condition Flag';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      acknowledgingTechnician: $ObjectMetadata.Link<ProcessControlTechnician, false>;
      triggeringReading: $ObjectMetadata.Link<TelemetryReading, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'flagId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcknowledgedAt'
       */
      acknowledgedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Description'
       */
      description: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagId'
       */
      flagId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAcknowledged'
       */
      isAcknowledged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RaisedAt'
       */
      raisedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReadingId'
       */
      readingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TechnicianId'
       */
      technicianId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AnomalousConditionFlag';
    status: 'ACTIVE';
    titleProperty: 'flagId';
    type: 'object';
    visibility: undefined;
  };
}

export const AnomalousConditionFlag = {
  type: 'object',
  apiName: 'AnomalousConditionFlag',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'flagId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AnomalousConditionFlag',
  },
} satisfies AnomalousConditionFlag & { internalDoNotUseMetadata: { rid: string } } as AnomalousConditionFlag;

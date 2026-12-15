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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9331 under ADR-2608130100 and ADR-0093.",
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

export const objDriverRoster = defineObject({
  apiName: "DriverRoster",
  displayName: "Driver Roster",
  pluralDisplayName: "Driver Rosters",
  description: "A registered hand/pedal vehicle driver with licensing, availability, and assignment status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    driverName: str(),
    licenseCategory: str(),
    availabilityStatus: str(),
    yearsOfService: int(),
    registrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTripRecord = defineObject({
  apiName: "TripRecord",
  displayName: "Trip Record",
  pluralDisplayName: "Trip Records",
  description: "A logged trip including fare, route, passenger count, and incident flags.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tripFare: dbl(),
    passengerCount: int(),
    routeDescription: str(),
    incidentFlag: bool(),
    departureTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A surfaced safety issue requiring governor review and resolution tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernSeverity: str(),
    concernDescription: str(),
    resolved: bool(),
    reportedTimestamp: ts(),
    resolutionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A vehicle maintenance work order with scheduling, cost estimate, and completion tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleIdentifier: str(),
    estimatedCost: dbl(),
    orderStatus: str(),
    scheduledDate: ts(),
    completionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "An independent governance directive issued by the HandPedalDispatchGovernor to constrain or approve actor actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveType: str(),
    directiveRationale: str(),
    binding: bool(),
    issuedTimestamp: ts(),
    expiryTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchAdvisorLog = defineObject({
  apiName: "DispatchAdvisorLog",
  displayName: "Dispatch Advisor Log",
  pluralDisplayName: "Dispatch Advisor Logs",
  description: "An advisory recommendation produced by the Hand/Pedal Vehicle Dispatch Advisor for dispatch decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recommendationType: str(),
    confidenceScore: dbl(),
    recommendationText: str(),
    acceptedByGovernor: bool(),
    generatedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDriverAssignedToTrip = defineLink({
  apiName: "driverAssignedToTrip",
  one: {
    object: objDriverRoster,
    metadata: {
      apiName: "tripRecords",
      displayName: "tripRecords",
      pluralDisplayName: "tripRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTripRecord,
    metadata: {
      apiName: "driverRoster",
      displayName: "driverRoster",
      pluralDisplayName: "driverRoster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTripGeneratedSafetyConcern = defineLink({
  apiName: "tripGeneratedSafetyConcern",
  one: {
    object: objTripRecord,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "tripRecord",
      displayName: "tripRecord",
      pluralDisplayName: "tripRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDriverLinkedToMaintenanceOrder = defineLink({
  apiName: "driverLinkedToMaintenanceOrder",
  one: {
    object: objDriverRoster,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "driverRoster",
      displayName: "driverRoster",
      pluralDisplayName: "driverRoster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDirectiveConstrainsAdvisorLog = defineLink({
  apiName: "governorDirectiveConstrainsAdvisorLog",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "advisorLogs",
      displayName: "advisorLogs",
      pluralDisplayName: "advisorLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchAdvisorLog,
    metadata: {
      apiName: "governorDirective",
      displayName: "governorDirective",
      pluralDisplayName: "governorDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorLogInformsTripRecord = defineLink({
  apiName: "advisorLogInformsTripRecord",
  one: {
    object: objDispatchAdvisorLog,
    metadata: {
      apiName: "tripRecords",
      displayName: "tripRecords",
      pluralDisplayName: "tripRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTripRecord,
    metadata: {
      apiName: "advisorLog",
      displayName: "advisorLog",
      pluralDisplayName: "advisorLog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDriverRosterEntry = defineCreateObjectAction({
  objectType: objDriverRoster,
  apiName: "register-driver-roster-entry",
  displayName: "Register Driver Roster Entry",
  description: "Registers a new hand/pedal vehicle driver into the dispatch roster with license and availability details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    driverName: reqStr(),
    licenseCategory: reqStr(),
    availabilityStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogTripFareAndIncident = defineCreateObjectAction({
  objectType: objTripRecord,
  apiName: "log-trip-fare-and-incident",
  displayName: "Log Trip Fare and Incident",
  description: "Records a completed trip with fare, passenger count, and any incident flags for audit-ledger compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tripFare: reqDbl(),
    passengerCount: reqInt(),
    routeDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSurfaceSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "surface-safety-concern",
  displayName: "Surface Safety Concern",
  description: "Creates a new safety concern record from a driver or automated sensor, routed to governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernSeverity: reqStr(),
    concernDescription: reqStr(),
    resolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "issue-maintenance-order",
  displayName: "Issue Maintenance Order",
  description: "Issues a maintenance work order for a vehicle, linking it to the responsible driver roster entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleIdentifier: reqStr(),
    estimatedCost: reqDbl(),
    orderStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "emit-governor-directive",
  displayName: "Emit Governor Directive",
  description: "Issues a binding or advisory directive from the HandPedalDispatchGovernor to constrain actor behavior.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveType: reqStr(),
    directiveRationale: reqStr(),
    binding: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAdvisorRecommendation = defineCreateObjectAction({
  objectType: objDispatchAdvisorLog,
  apiName: "record-advisor-recommendation",
  displayName: "Record Advisor Recommendation",
  description: "Logs a dispatch recommendation from the advisor with confidence scoring for governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recommendationType: reqStr(),
    confidenceScore: reqDbl(),
    recommendationText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

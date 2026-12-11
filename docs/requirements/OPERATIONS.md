---
area: OPERATIONS
status: Draft
owner: PM agent (Tenheads)
milestone: 
target_release: 
---
# THG requirements: Operations

_Maintained by Tenheads: changes go through the PM agent and are approved by the delivery lead. Open an issue or comment on the PR to ask for a change._

## Requirements

| ID | Requirement | Acceptance criteria | Priority | Status | Issues | Version | Source |
|---|---|---|---|---|---|---|---|
| REQ-OPERATIONS-1 | **API version reporting on health check**<br>#4 | 1. GET /health returns a JSON response containing the 'version' field.<br>2. The 'version' value matches the version defined in apps/api/package.json.<br>3. If apps/api/package.json is missing, the 'version' field reads 'unknown'.<br>4. The version field is a semantic version (MAJOR.MINOR.PATCH). | Should | Approved | #4 |  | PM (job 01a264b0-d1b6-7ff7-9ace-b31ecb1b0758) |

## Out of scope

## Open questions

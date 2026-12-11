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
| REQ-OPERATIONS-1 | **API version reporting on health check**<br>#4 | 1. GET /health returns a JSON response containing the 'version' field.<br>2. The 'version' value matches the version defined in apps/api/package.json.<br>3. If apps/api/package.json is missing, the 'version' field reads 'unknown'. | Should | Approved |  |  | PM (job 01a2642f-566f-776c-a27c-3de7a0c42b97) |

## Out of scope

## Open questions

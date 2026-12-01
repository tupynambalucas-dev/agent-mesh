---
trigger: model_decision
description: "Apply when designing, querying, mutating, or automating Google AppSheet apps, schemas, or Studio UI."
---

# AppSheet Domain Rules

1. **Primary Key Invariant**: Every table MUST declare `<Entity>Id` (or `Id`) typed as `Text` with initial value `UNIQUEID()`.
2. **Foreign Keys**: Name Ref columns after the parent entity (`CustomerId`, `OrderId`) or `<Entity>Ref` with type `Ref`.
3. **Formula Typography**: Write all AppSheet functions (`SELECT()`, `FILTER()`, `LOOKUP()`, `INDEX()`, `ISNOTBLANK()`) in strict uppercase.
4. **REST API v2 Idempotency**: Use deterministic keys on `mutate_records` and run `Find` with `Selector` before batch mutations.
5. **Studio Playwright Automation**: Default to isolated headless profile (`${PLUGIN_DATA}/appsheet-profile`), wait for settle via `browser_wait_for`, and dismiss modals before schema actions.

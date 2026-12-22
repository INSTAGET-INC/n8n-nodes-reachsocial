# Maintaining ReachSocial for n8n

Read [the setup and spending rules](README.md) first. This repository contains
the public n8n node, credentials, tests, examples and templates. Never include
server code, real keys, private payloads or execution history.

## When the API changes

1. Check [public service IDs](https://reachsocial.dev/v1/services), their
   individual contracts and [OpenAPI](https://reachsocial.dev/openapi.json).
   Keep private, disabled and candidate services out of the picker. Review
   input types, pagination, limits and outputs even if the IDs are unchanged.
2. Update `nodes/ReachSocial/operations.ts`, `ReachSocial.node.ts` and
   `tests/node.test.cjs`. Preserve saved workflow IDs and parameter names.
   Version incompatible changes. Use the n8n credential for authentication
   and the n8n HTTP helper with a fixed ReachSocial host. No runtime dependencies.
3. Keep Free-only execution as the default. Use a distinct saved key and
   original input for each paid or retried item. Recovery must never execute.
   Test with synthetic responses. Never spend customer credits during checks.
4. Review `workflows/`, `examples/`, workflow tests, README, CHANGELOG and
   both drafts in `docs/`. Coordinate with the
   [client documentation and agent skill](https://github.com/INSTAGET-INC/ReachSocial.dev).
   Include a link to that update or explain why it is unaffected.

## Verification and release

Use Node 24 and run the [development checks](README.md#development).
The catalog check compares the built picker to the deployed service IDs.
For pre-release development pipe an equivalent reviewed JSON fixture into
`node scripts/check-catalog.cjs`. Keep ordinary unit tests offline.

When a release is requested, align package and lockfile versions, changelog,
tag and workflow downloads. Check that the version is neither published nor
already staged. Run the manual [staging workflow](.github/workflows/publish.yml)
from main. Review the run SHA, provenance and tarball before owner approval.
After npm approval, verify the exact published version and scan it. Track
GitHub, npm and [Creator Portal review](docs/creator-portal.md) separately.
Never claim n8n verification or Cloud availability without confirmation.

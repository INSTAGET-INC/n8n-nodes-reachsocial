# Release notes

## 0.1.0 · 2026-12-22

- Added 20 data operations across six platforms, API key authentication,
  Get Balance and Recover Request. Purchased credits are disabled by default.
- Released [five HTTP workflows and one native example](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/releases/tag/v0.1.0).
- Passed 33 offline tests and a local package scan. Imported all five HTTP
  workflows in isolated n8n 3.7.4. Ran the Instagram HTTP and native examples
  against synthetic responses and checked distinct keys, zero paid allowance
  and descending CSV order. Live authentication and provider calls remain untested.
- [Staged the npm package](https://github.com/INSTAGET-INC/n8n-nodes-reachsocial/actions/runs/51132459371)
  with [signed provenance](https://search.sigstore.dev/?logIndex=4549278868).
  See the [submission draft](docs/creator-portal.md) for review steps.

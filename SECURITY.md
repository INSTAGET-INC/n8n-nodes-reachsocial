# Security

Report suspected issues privately through GitHub security reporting if
available, or through the support channel on reachsocial.dev. Include the
package version and a minimal synthetic workflow. Remove credentials,
execution data, personal information and recovery keys.

The node uses the host's n8n-workflow peer. It has no direct runtime
dependencies or installation hooks. Check the host environment separately.

## Release review

Run the README checks and inspect the npm archive before staging.
CI checks the shipped files, runtime advisories and registry signatures.
Review development audit output separately before approving a release.

On December 23, 2026 the development audit reported 20 moderate and two high
findings. The high findings involve domutils in the n8n lint toolchain.
Recheck upstream CLI and plugin releases before staging. Avoid forced
major overrides. Run build tools on isolated runners without production
credentials. Review Socket dependency alerts by package, version and path.
A local scan cannot verify provenance for an unpublished version.

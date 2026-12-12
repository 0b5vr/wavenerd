# CONTRIBUTING.md I guess

### How to deploy

Run the workflow "Deploy wavenerd-deck to npm" on the `dev` branch in GitHub Actions.
You can trigger the workflow by clicking the "Run workflow" button at the top right of the page below.

https://github.com/0b5vr/wavenerd/actions/workflows/deploy-wavenerd-deck.yml

The workflow bumps the version in package.json, commits it, tags the commit as `wavenerd-deck@<version>`, publishes the package to npm, and pushes the commit to the `dev` branch along with the tag.

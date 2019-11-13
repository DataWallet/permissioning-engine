# Permissioning Engine

Hosted solution to allow an org's users to set permissions and make data requests with that org to a cosmos ledger.

## Getting Started

### Prerequisites

you will need

- node 10.16
- golang

and the [Permissioning Engine Blockchian](https://github.com/DataWallet/permissioning-engine-blockchain) repo.

```sh
git clone git@github.com:DataWallet/permissioning-engine-blockchain.git
make docker
make dxzcli
./dxzcli keys add gm --recover
```

then add an 8-digit password (e.g. 12345678)

and seed:

```
grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest
```

and finally:

```sh
make initialize-data
```

### Installing

Then to run the Permissioning Engine proper

```sh
make dev-permission-settings &
make dev-server
```

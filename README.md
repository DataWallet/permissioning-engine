# Permissioning Engine

Hosted solution that allows an organization to get permission from their customers to use their data on a granular basis. Supported by a Cosmos ledger.

## Getting Started

### Prerequisites

Install

- Node.JS 10.16
- Golang

Clone this repository, and initialize the Cosmos submodule:

```sh
git clone --recursive git@github.com:DataWallet/permissioning-engine.git
git submodule update --recursive --init
```

Follow the Readme in the [Permissioning Engine Blockchain](https://github.com/DataWallet/permissioning-engine-blockchain) repository to import the Cosmos account.

### Installing

Use the following command to initialize the Cosmos blockchain and all services

```sh
make all-services-and-cosmos
```

Then in a new terminal, run the following commands to create a test company and cluster, and then a dashboard user with your email address:

```sh
make create-test-company
make create-dashboard-user
```

Finally, run the following command to run all FrontEnds:

```sh
make all-frontends
```

You should see in the terminal the URL for each FrontEnd. Important: don't forget to delete the browser's cache in the Development Tools if you ran a previous version of the Dashboard.

# Permissioning Engine

Hosted solution that allows an organization to get permission from their customers to use their data on a granular basis. Supported by a Cosmos ledger.

## Getting Started

### Prerequisites

Install

- node 10.16
- golang

Clone this repository, including its submodule:

```sh
git clone --recursive git@github.com:DataWallet/permissioning-engine.git
```

Initialize the Cosmos submodule:

```sh
cd packages/cosmos-blockchain
git submodule init
git submodule update
```

Follow the rules in the [Permissioning Engine Blockchain](https://github.com/DataWallet/permissioning-engine-blockchain) repository to create an account.

### Installing

Comment out the line that calls `sendSignedMessage` in the file `scropts/demo-data/index.js`

Use these commands to start the Cosmos node and create the initial roles:

```sh
make dev-cosmos
make initialize-data
```

Use these 2 commands to run all the services and frontends:

```sh
make all-services
make all-frontends
```

You should see in the terminal the URL for each FrontEnd.

To make sure the services can locate the Cosmos node, you will need to create an entry in the database, defining where it is running. Log in to the database (you can find the credentials in the `docker-compose.yml` file) and run the following command:

```
INSERT INTO "signing_service"."clusters"("company_id","cosmos_rest_url")
VALUES ('00000000-0000-0000-0000-000000000000', 'http://localhost:1317');
```

The Dashboard requires a user to log in. If you ran a previous version of it, make sure you clear the Local Storage (in Chrome, you can do this from the Developer Tools). Run the following command in a new terminal:

```sh
make create-dashboard-user
```

Then you can open your browser and go to the Dashboard, in order to create Categories, Use Cases, Data Objects, etc, and publish your first draft. Then you should see all this data in the Permissioning Service.

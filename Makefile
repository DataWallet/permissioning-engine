PACKAGE_JSON_FILES = $(wildcard packages/*/package.json)

colon := :

db_host := localhost
db_port_dev := 5432
db_user := dw_user
db_pass := dw_pass
db_name := permissioning_engine

pg_args := -h$(db_host) -U$(db_user)
pg_env := PGPASSWORD=$(db_pass)
psql_dev := $(pg_env) docker-compose exec -T db_dev psql $(pg_args)
pg_dump := $(pg_env) pg_dump $(pg_args)

db_dump_file_name := db_dump.sql

signing_service_schema := signing_service
admin_service_schema := admin_service

# -----------------------------------------------------------------------------
# DB
.PHONY: initialize-database
initialize-database:
	docker-compose up -d db_dev
	sleep 3
	@echo Creating DB...
	@$(psql_dev) -d postgres -c 'CREATE DATABASE $(db_name)' || echo "Database exists, skipping...";

.PHONY: dumps
dumps:
	mkdir dumps
	touch dumps

.PHONY: db-dump
db-dump: dumps
	$(pg_dump) $(db_name) > dumps/$(db_dump_file_name)

.PHONY: db-import
db-import: dumps
	@$(psql_dev) -d $(db_name) -c 'DROP DATABASE IF EXISTS $(db_name)'
	@$(psql_dev) -d $(db_name) -c 'CREATE DATABASE $(db_name)'
	@echo Importing DB...
	$(psql_dev) $(db_name) < dumps/$(db_dump_file_name) > /dev/null

.PHONY: create-test-company
create-test-company:
	@echo Creating test company...
	@$(psql_dev) -d $(db_name) -c 'INSERT INTO "${admin_service_schema}"."companies" (id, name) VALUES ('\''00000000-0000-0000-0000-000000000000'\'', '\''Datawallet'\'')'
	@$(psql_dev) -d $(db_name) -c 'INSERT INTO "${signing_service_schema}"."clusters" ("company_id","cosmos_rest_url") VALUES ('\''00000000-0000-0000-0000-000000000000'\'', '\''http://localhost:1317'\'')'

# -----------------------------------------------------------------------------
# GENERAL
.PHONY: test
test: deps
	yarn lerna run --stream test

integration-test: deps
	docker-compose up -d
	sleep 3
	yarn lerna run --stream integration-test
	docker-compose down -v

ci-coverage: deps
	docker-compose up -d
	sleep 3
	CI=true node -r esm scripts/coverage.js
	docker-compose down -v

# -----------------------------------------------------------------------------
# COSMOS
.PHONY: dev-cosmos
dev-cosmos: deps
	cd packages/cosmos-blockchain && $(MAKE) docker-detach
	sleep 9 # We wait so that the correct sequence number is returned for the cosmos address

# -----------------------------------------------------------------------------
# DASHBOARD
setup-dashboard: deps
	yarn lerna run --stream \
		--scope=@datawallet/admin-service \
	generate_key_pair

.PHONY: create-dashboard-user
create-dashboard-user: setup-dashboard
	yarn workspace @datawallet/admin-service create_user

.PHONY: create-test-requests
create-test-requests: deps
	node -r esm ./packages/admin-service/scripts/create_mock_data.js

.PHONY: create-dashboard-categories
create-dashboard-categories: setup-dashboard
	yarn workspace @datawallet/admin-service create_categories

.PHONY: create-dashboard-company
create-dashboard-company: setup-dashboard
	yarn workspace @datawallet/admin-service create_company

.PHONY: create-dashboard-default-company
create-dashboard-default-company: setup-dashboard
	yarn workspace @datawallet/admin-service create_default_company

.PHONY: dev-dashboard
dev-dashboard: setup-dashboard
	docker-compose up -d
	yarn lerna run --stream \
		--scope=@datawallet/dashboard \
		--scope=@datawallet/admin-service \
		--scope=@datawallet/stripe-service \
	dev

# -----------------------------------------------------------------------------
# DATA-UPLOAD
.PHONY: dev-data-upload
dev-data-upload: deps
	docker-compose up -d db_dev party_bus
	yarn lerna run --stream \
		--scope=@datawallet/data-upload \
		--scope=@datawallet/data-upload-service \
	dev

# -----------------------------------------------------------------------------
# NO-ACCOUNT-APP
.PHONY: no-account-app
no-account-app: deps
	docker-compose up -d
	yarn lerna run --stream \
		--scope=@datawallet/no-account-app \
		--scope=@datawallet/request-service \
		dev

# -----------------------------------------------------------------------------
# INTL
.PHONY: test-intl
test-intl: deps
	yarn lerna run --stream --scope=@datawallet/intl test

# -----------------------------------------------------------------------------
# PERMISSION_settings
.PHONY: dev-permission-settings
dev-permission-settings: dev-cosmos
	docker-compose up -d
	yarn lerna run --stream \
		--scope=@datawallet/permission-settings \
		--scope=dummy-company \
		--scope=@datawallet/server dev

# -----------------------------------------------------------------------------
# PERMISSION_SETTINGS_SERVICE
.PHONY: dev-permission-settings-service
dev-permission-settings-service: deps
	docker-compose up -d
	yarn lerna run --stream \
		--scope=@datawallet/permission-settings-service dev

# -----------------------------------------------------------------------------
# PERMISSIONING_ENGINE_SDK
.PHONY: dev-permissioning-engine-sdk
dev-permissioning-engine-sdk: deps
	yarn lerna run --stream --scope=@datawallet/permission-engine-sdk dev

# -----------------------------------------------------------------------------
.PHONY: secure-execution-iframe
secure-execution-iframe:
	yarn lerna run --stream --scope=@datawallet/secure-execution-iframe dev

# -----------------------------------------------------------------------------
# PERMISSIONING_COSMOS_SDK

# -----------------------------------------------------------------------------
# REQUEST_SERVICE
dev-request-service: deps
	yarn lerna run --stream --scope=@datawallet/request-service dev

# -----------------------------------------------------------------------------
# SERVER
.PHONY: dev-server
dev-server:
	docker-compose up -d
	yarn lerna run dev --scope=@datawallet/server --stream

# -----------------------------------------------------------------------------
# SIGNING-SERVICE
.PHONY: dev-signing-service
dev-signing-service:
	docker-compose up -d
	yarn lerna run dev --scope=@datawallet/signing-service --stream

.PHONY: all-services
all-services: deps initialize-database
	docker-compose up -d
	yarn lerna run dev --parallel \
		--scope=@datawallet/signing-service \
		--scope=@datawallet/permission-settings-service \
		--scope=@datawallet/permission-settings \
		--scope=@datawallet/secure-execution-iframe \
		--scope=@datawallet/data-upload-service \
		--scope=@datawallet/admin-service \
		--scope=@datawallet/dashboard \
		--scope=@datawallet/request-service \
		--scope=@datawallet/no-account-app \
		--scope=@datawallet/stripe-service

test-all-builds: deps
	yarn webpack --config ./webpack.config.prod.js

.PHONY: all-frontends
all-frontends: deps
	node -r esm development/server.js;

.PHONY: all-services-and-cosmos
all-services-and-cosmos: deps
	$(MAKE) clean-containers
	cd packages/cosmos-blockchain && $(MAKE) docker-detach
	sleep 15 # We wait so that the correct sequence number is returned for the cosmos address
	node -r esm scripts/demo-roles
	$(MAKE) all-services

.PHONY: create-cosmos-roles
create-cosmos-roles:
	node -r esm scripts/demo-roles

# -----------------------------------------------------------------------------
# STORYBOOK
.PHONY: storybook
storybook: deps
	yarn lerna run --stream --scope=@datawallet/storybook storybook

.PHONY: storybook-test
storybook-test: deps
	yarn lerna run --stream --scope=@datawallet/storybook test

.PHONY: update-snapshots
update-snapshots: deps
	yarn lerna run --stream --scope=@datawallet/storybook test:update-snapshots

# -----------------------------------------------------------------------------
# UTILS
node_modules: package.json $(PACKAGE_JSON_FILES)
	yarn lerna bootstrap
	touch node_modules

.PHONY: deps
deps: node_modules

.PHONY: clean
clean:
	rm -rf ./node_modules
	rm -rf ./packages/*/node_modules

.PHONY: lint
lint:
	yarn eslint .

.PHONY: ci
ci: lint test test-cosmos integration-test

.PHONY: check-ports
check-ports:
	lsof -Pi $(colon)$(db_port_dev) -sTCP$(colon)LISTEN +c10 | grep -v com.docker | grep $(db_port_dev) && { echo 'Port $(db_port_dev) is already in use'; exit 1; } || exit 0

.PHONY: clean-containers
clean-containers:
	cd packages/cosmos-blockchain && docker-compose down -v
	docker-compose down -v

.PHONY: test-cosmos
test-cosmos: deps clean-containers
	cd packages/cosmos-blockchain && docker-compose up -d cosmos_validator
	sleep 10
	cd packages/cosmos-blockchain && docker-compose up -d rest_server
ifeq "${CI}" "true"
	sleep 30 # We wait so that the correct sequence number is returned for the cosmos address
endif
	sleep 10

	docker-compose up -d party_bus

	node -r esm scripts/demo-roles
	cd packages/cosmos-blockchain && docker-compose down -v
	docker-compose down -v

.PHONY: create-test-draft
create-test-draft: deps
	node -r esm scripts/demo-data


.PHONY: stripe-sync
stripe-sync: deps
	lerna run --stream --scope=@datawallet/stripe-service sync

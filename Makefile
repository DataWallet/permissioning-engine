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

# -----------------------------------------------------------------------------
# DB
.PHONY: initialize-database
initialize-database:
	docker-compose up -d db_dev
	sleep 3
	@echo Creating DB...
	@$(psql_dev) -d postgres -c 'CREATE DATABASE $(db_name)' || echo "Database exists, skipping...";
	@echo Creating citext extension...
	@$(psql_dev) -d $(db_name) -c 'CREATE EXTENSION IF NOT EXISTS citext WITH SCHEMA public'
	@echo Creating pgcrypto extension...
	@$(psql_dev) -d $(db_name) -c 'CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public'

.PHONY: migrate-dashboard-database
migrate-dashboard-database: initialize-database
	docker-compose up -d db_dev
	@echo Creating dashboard schema...
	@$(psql_dev) -d $(db_name) -c 'CREATE SCHEMA IF NOT EXISTS dashboard'
	@echo Creating dashboard.migrations table...
	@$(psql_dev) -d $(db_name) -c 'CREATE TABLE IF NOT EXISTS dashboard.migrations(last_completed_migration SMALLINT)'
	node -r esm packages/dashboard-server/scripts/migrate.js

.PHONY: migrate-server-database
migrate-cosmos-database: initialize-database
	docker-compose up -d db_dev
	@echo Creating server schema...
	@$(psql_dev) -d $(db_name) -c 'CREATE SCHEMA IF NOT EXISTS cosmos'
	@echo Creating cosmos.migrations table...
	@$(psql_dev) -d $(db_name) -c 'CREATE TABLE IF NOT EXISTS cosmos.migrations(last_completed_migration SMALLINT)'
	node -r esm packages/server/scripts/migrate.js

.PHONY: migrate-signing-service-database
migrate-signing-service-database: initialize-database
	docker-compose up -d db_dev
	@echo Creating signing_service schema...
	@$(psql_dev) -d $(db_name) -c 'CREATE SCHEMA IF NOT EXISTS signing_service'
	@echo Creating signing_service.migrations table...
	@$(psql_dev) -d $(db_name) -c 'CREATE TABLE IF NOT EXISTS signing_service.migrations(last_completed_migration SMALLINT)'
	node -r esm packages/signing-service/scripts/migrate.js

.PHONY: migrate-data-upload-service-database
migrate-data-upload-service-database: initialize-database
	docker-compose up -d db_dev
	@echo Creating data_upload_service schema...
	@$(psql_dev) -d $(db_name) -c 'CREATE SCHEMA IF NOT EXISTS data_upload_service'
	@echo Creating data_upload_service.migrations table...
	@$(psql_dev) -d $(db_name) -c 'CREATE TABLE IF NOT EXISTS data_upload_service.migrations(last_completed_migration SMALLINT)'
	node -r esm packages/data-upload-service/scripts/migrate.js

.PHONY: migrate-request-service-database
migrate-request-service-database: initialize-database
	docker-compose up -d db_dev
	@echo Creating request_service schema
	@$(psql_dev) -d $(db_name) -c 'CREATE SCHEMA IF NOT EXISTS request_service'
	@echo Creating request_service.migrations table...
	@$(psql_dev) -d $(db_name) -c 'CREATE TABLE IF NOT EXISTS request_service.migrations(last_completed_migration SMALLINT)'
	node -r esm packages/request-service/scripts/migrate.js

.PHONY: dumps
dumps:
	mkdir dumps
	touch dumps

.PHONY: db-dump
db-dump: dumps
	$(pg_dump) $(db_name) > dumps/$(db_dump_file_name)

.PHONY: db-import
db-import: dumps
	@$(psql_dev) -d postgres -c 'DROP DATABASE IF EXISTS $(db_name)'
	@$(psql_dev) -d postgres -c 'CREATE DATABASE $(db_name)'
	@echo Importing DB...
	$(psql_dev) $(db_name) < dumps/$(db_dump_file_name) > /dev/null

# -----------------------------------------------------------------------------
# GENERAL
.PHONY: test
test: deps
	lerna run --stream test

integration-test: deps
	docker-compose up -d party_bus
	lerna run --stream integration-test
	docker-compose down -v

# -----------------------------------------------------------------------------
# COSMOS
.PHONY: dev-cosmos
dev-cosmos: deps
	cd packages/cosmos-blockchain && $(MAKE) docker-detach
	sleep 9 # We wait so that the correct sequence number is returned for the cosmos address

# -----------------------------------------------------------------------------
# DASHBOARD
setup-dashboard: deps migrate-dashboard-database
	lerna run --stream \
		--scope=@datawallet/dashboard-server \
	generate_key_pair

.PHONY: create-dashboard-user
create-dashboard-user: setup-dashboard
	lerna exec \
		--scope=@datawallet/dashboard-server \
	-- yarn create_user

.PHONY: dev-dashboard
dev-dashboard: setup-dashboard
	docker-compose up -d db_dev
	lerna run --stream \
		--scope=@datawallet/dashboard \
		--scope=@datawallet/dashboard-server \
	dev

# -----------------------------------------------------------------------------
# DATA-UPLOAD
.PHONY: dev-data-upload
dev-data-upload: deps migrate-data-upload-service-database
	docker-compose up -d db_dev party_bus
	lerna run --stream \
		--scope=@datawallet/data-upload \
		--scope=@datawallet/data-upload-service \
	dev

# -----------------------------------------------------------------------------
# NO-ACCOUNT-APP
.PHONY: no-account-app
no-account-app: deps migrate-request-service-database
	docker-compose up -d
	lerna run --stream \
		--scope=@datawallet/no-account-app \
		--scope=@datawallet/request-service \
		dev

# -----------------------------------------------------------------------------
# INTL
.PHONY: test-intl
test-intl: deps
	lerna run --stream --scope=@datawallet/intl test

# -----------------------------------------------------------------------------
# PERMISSION_settings
.PHONY: dev-permission-settings
dev-permission-settings: dev-cosmos
	docker-compose up -d
	lerna run --stream \
		--scope=@datawallet/permission-settings \
		--scope=dummy-company \
		--scope=@datawallet/server dev

# -----------------------------------------------------------------------------
# PERMISSION_SETTINGS_SERVICE
.PHONY: dev-permission-settings-service
dev-permission-settings-service: deps
	docker-compose up -d
	lerna run --stream \
		--scope=@datawallet/permission-settings-service dev

# -----------------------------------------------------------------------------
# PERMISSIONING_ENGINE_SDK
.PHONY: dev-permissioning-engine-sdk
dev-permissioning-engine-sdk: deps
	lerna run --stream --scope=@datawallet/permission-engine-sdk dev

# -----------------------------------------------------------------------------
# PERMISSIONING_COSMOS_SDK

# -----------------------------------------------------------------------------
# REQUEST_SERVICE
dev-request-service: deps
	lerna run --stream --scope=@datawallet/request-service dev

# -----------------------------------------------------------------------------
# SERVER
.PHONY: dev-server
dev-server:
	docker-compose up -d
	lerna run dev --scope=@datawallet/server --stream

# -----------------------------------------------------------------------------
# SIGNING-SERVICE
.PHONY: dev-signing-service
dev-signing-service:
	docker-compose up -d
	lerna run dev --scope=@datawallet/signing-service --stream

# -----------------------------------------------------------------------------
# STORYBOOK
.PHONY: storybook
storybook: deps
	lerna run --stream --scope=@datawallet/storybook storybook

.PHONY: storybook-test
storybook-test: deps
	lerna run --stream --scope=@datawallet/storybook test

.PHONY: update-snapshots
update-snapshots: deps
	lerna run --stream --scope=@datawallet/storybook test:update-snapshots

# -----------------------------------------------------------------------------
# UTILS
node_modules: package.json $(PACKAGE_JSON_FILES)
	lerna bootstrap
	touch node_modules

.PHONY: deps
deps: node_modules

.PHONY: clean
clean:
	rm -r ./node_modules
	rm -r ./packages/*/node_modules

.PHONY: lint
lint:
	yarn eslint .

.PHONY: ci
ci: lint test test-cosmos integration-test

.PHONY: initialize-data
initialize-data: deps
	node -r esm scripts/demo-data

.PHONY: check-ports
check-ports:
	lsof -Pi $(colon)$(db_port_dev) -sTCP$(colon)LISTEN +c10 | grep -v com.docker | grep $(db_port_dev) && { echo 'Port $(db_port_dev) is already in use'; exit 1; } || exit 0

.PHONY: clean-containers
clean-containers:
	cd packages/cosmos-blockchain && docker-compose down -v
	docker-compose down -v

.PHONY: test-cosmos
test-cosmos: deps clean-containers
	cd packages/cosmos-blockchain && $(MAKE) docker-detach
	sleep 9 # We wait so that the correct sequence number is returned for the cosmos address
	docker-compose up -d redis
	node -r esm scripts/demo-data
	node -r esm scripts/test-cosmos
	docker-compose down -v

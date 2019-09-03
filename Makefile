PACKAGE_JSON_FILES = $(wildcard packages/*/package.json)

# -----------------------------------------------------------------------------
# GENERAL
.PHONY: test
test: deps
	lerna run --stream test

# -----------------------------------------------------------------------------
# COSMOS_API
.PHONY: dev-cosmos-api
dev-cosmos-api: deps
	echo todo;

# -----------------------------------------------------------------------------
# DASHBOARD
setup-dashboard: deps
	lerna run --stream \
		--scope=@datawallet/dashboard-server \
	generate_key_pair

.PHONY: create-dashboard-user
create-dashboard-user: setup-dashboard
	lerna run --stream \
		--scope=@datawallet/dashboard-server \
	create_user

.PHONY: dev-dashboard
dev-dashboard: setup-dashboard
	lerna run --stream \
		--scope=@datawallet/dashboard \
		--scope=@datawallet/dashboard-server \
	dev

# -----------------------------------------------------------------------------
# NO-ACCOUNT-APP
.PHONY: no-account-app
no-account-app: deps
	lerna run --stream --scope=@datawallet/no-account-app dev

# -----------------------------------------------------------------------------
# INTL
.PHONY: test-intl
test-intl: deps
	lerna run --stream --scope=@datawallet/intl test

# -----------------------------------------------------------------------------
# PERMISSION_settings
.PHONY: dev-permission-settings
dev-permission-settings: deps
	docker-compose up -d
	lerna run --stream \
		--scope=@datawallet/permission-settings \
		--scope=dummy-company \
		--scope=@datawallet/server dev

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
ci: lint test

.PHONY: initialize-data
initialize-data: deps
	node -r esm scripts/demo-data

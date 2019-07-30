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
.PHONY: dev-dashboard
dev-dashboard: deps
	lerna run --stream \
		--scope=@datawallet/dashboard \
		--scope=@datawallet/dashboard-server \
	start

# -----------------------------------------------------------------------------
# FORMS
.PHONY: dev-forms
dev-forms: deps
	lerna run --stream --scope=@datawallet/forms start

# -----------------------------------------------------------------------------
# INTL
.PHONY: test-intl
test-intl: deps
	lerna run --stream --scope=@datawallet/intl test

# -----------------------------------------------------------------------------
# PERMISSION_settings
.PHONY: dev-permission-settings
dev-permission-settings: deps
	lerna run --stream --scope=@datawallet/permission-settings start

# -----------------------------------------------------------------------------
# PERMISSIONING_ENGINE_SDK
.PHONY: dev-permissioning-engine-sdk
dev-permissioning-engine-sdk: deps
	lerna run --stream --scope=@datawallet/permission-engine-sdk start

# -----------------------------------------------------------------------------
# PERMISSIONING_COSMOS_SDK

# -----------------------------------------------------------------------------
# REQUEST_SERVICE
dev-request-service: deps
	lerna run --stream --scope=@datawallet/request-service start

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
.PHONY: node_modules
node_modules: package.json
	touch node_modules

.PHONY: deps
deps: node_modules
	lerna bootstrap

.PHONY: clean
clean:
	rm -r ./node_modules
	rm -r ./packages/*/node_modules

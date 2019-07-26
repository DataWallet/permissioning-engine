# -----------------------------------------------------------------------------
# GENERAL
test: deps
	lerna run --stream test

# -----------------------------------------------------------------------------
# COSMOS_API
dev-cosmos-api: deps
	echo todo;

# -----------------------------------------------------------------------------
# DASHBOARD
dev-dashboard: deps
	lerna run --stream \
		--scope=@datawallet/dashboard \
		--scope=@datawallet/dashboard-server \
	start

# -----------------------------------------------------------------------------
# FORMS
dev-forms: deps
	lerna run --stream --scope=@datawallet/forms start

# -----------------------------------------------------------------------------
# INTL
test-intl: deps
	lerna run --stream --scope=@datawallet/intl test

# -----------------------------------------------------------------------------
# PERMISSION_settings
dev-permission-settings: deps
	lerna run --stream --scope=@datawallet/permission-settings start

# -----------------------------------------------------------------------------
# PERMISSIONING_ENGINE_SDK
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


# -----------------------------------------------------------------------------
# SIGNING-SERVICE
.PHONY: dev-signing-service
dev-signing-service:
	docker-compose up -d
	lerna run dev --scope=@datawallet/signing-service --stream


# -----------------------------------------------------------------------------
# STORYBOOK
storybook: deps
	lerna run --stream --scope=@datawallet/storybook storybook

storybook-test: deps
	lerna run --stream --scope=@datawallet/storybook test

update-snapshots: deps
	lerna run --stream --scope=@datawallet/storybook test:update-snapshots

# -----------------------------------------------------------------------------
# UTILS
node_modules: package.json
	touch node_modules

deps: node_modules
	lerna bootstrap

clean:
	rm -r ./node_modules
	rm -r ./packages/*/node_modules

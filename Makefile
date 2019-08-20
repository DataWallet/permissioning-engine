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
.PHONY: dev-dashboard
dev-dashboard: deps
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
initialize-data:
	curl -d '{"id":"marketing","name":"Marketing and communications","description":"Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa.","useCaseIds":["547deaf7-7620-4434-95b3-58675999c4b7","c00e5d67-c275-4389-aded-7d8b151cbd5b"]}' -H "Content-Type: application/json" -X POST http://localhost:5000/permissions/categories
	curl -d '{"id":"emergency","name":"Emergency Services","description":"Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa.","useCaseIds":["cdf7ed27-5ad5-4028-b664-880fc7581c77"]}' -H "Content-Type: application/json" -X POST http://localhost:5000/permissions/categories

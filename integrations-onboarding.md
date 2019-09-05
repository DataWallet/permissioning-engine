# Intro

### What are integrations?

An "integration" is a fancy name for something that reacts on user actions.
In this case, only user-permission changes and data-requests (download, delete, lookup) are handled.
examples:

1. a user changes their permission, there's a webhook that post the change to a third party api
2. a user requests a data download, this creates a card on trello
3. a user requests a lookup, this creates a task on jira

Where is gets complex, we need to create a feedback loop to the user, when in example (2) above, the card is created, it can be moved to a different column and then if this column is defined as "data is ready" column, it should trigger the download flow for the user and inform them the data is indeed ready.

eg: a manager moves the trello card to done, a webhook was setup to inform `dashboard-server` of this change.

## What are integrations providers?

Since we will have integrations of different sorts with different company, we called them.. providers, trello is one, salesforce is one, jira too, here's a non-exhaustive list:

- HTTP webhooks
- MyPreferences
- Oracle
- SAP
- Salesforce
- OnePoint
- Trello
- Jira (atlassian)
- Zapier
- Zendesk
- Slack

# How to add a integration provider

Hopefully it should require only a few main files. Let's take the example of trello since it's already implemented.

```zsh
❯ find packages -name '*trello*' | grep -vE 'dist|images'
packages/ui/components/dashboard/integrations/data-request/providers/trello.js
packages/storybook/stories/screens/admin/integrations-providers/trello.js
packages/server/lib/services/providers/trello
packages/dashboard/src/state/providers/trello.js
packages/dashboard/src/containers/providers/trello.js
packages/dashboard-server/lib/strategies/trello.js
packages/dashboard-server/lib/providers/trello.js
```

That looks like a lot, but let's walk through it together.

### **packages/ui/components/dashboard/integrations/data-request/providers/trello.js**

That's the componnt that exports the 3 "bodies" of the tabs visible here in james' design: https://xd.adobe.com/spec/8dcadcb5-e3fc-4e90-6ff0-547439af2ef0-fbfb/screen/218f7258-38d9-4dbd-bef0-5b22aa793ec1/Integration-Config

### **packages/storybook/stories/screens/admin/integrations-providers/trello.js**

That's the storybook file, there to show the dumb component.

### **packages/dashboard/src/state/providers/trello.js**

That's the container (as in: `Trello.useContainer()`) that provide the functionality to interact with the dashboard-server. There's no real guideline how it should be structured, but it should expose at least a `saveChanges` that interacts with `dashboard-server`

### **packages/dashboard-server/lib/strategies/trello.js**

That's a failry simple wrapper around `passport`

### **packages/dashboard-server/lib/providers/trello.js**

That's the `dashboard-server` part of the flow, it handles getting information (in this case, lists, boards) from the **third-party-api** with the current credentials of the user so the front-end doesn't need to worry about tokens.

### **packages/server/lib/services/providers/trello**

Irrelevant to the current discussion, but this is the file that will handle the card changes described above to give user feedback when their requests have been handled

### ⚠️⚠️⚠️ **packages/dashboard/src/containers/providers/trello.js**

That's the most complex component and will require most of your time most likely, it binds everything together, it uses the `Trello.useContainer()` and renders the components coded above as well as handles the fetching/saving logic.

## Final notes about integrating:

In the end, you should have something like

```zsh
packages/ui/components/dashboard/integrations/data-request/providers/<new_provider_name>.js
packages/storybook/stories/screens/admin/integrations-providers/<new_provider_name>.js
packages/server/lib/services/providers/<new_provider_name>
packages/dashboard/src/state/providers/<new_provider_name>.js
packages/dashboard/src/containers/providers/<new_provider_name>.js
packages/dashboard-server/lib/strategies/<new_provider_name>.js
packages/dashboard-server/lib/providers/<new_provider_name>.js
```

in your dirty git repo. It's quite a lot and I suggest first making all the api routes and data getting as well as the jwt dance.

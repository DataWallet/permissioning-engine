/* eslint-disable react/forbid-prop-types */
import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import * as R from 'ramda';
import {Box, Keyboard, Markdown} from 'grommet';
import draftTransformer from '@datawallet/common/shared/admin-draft-transformer';
import PureDataComponent from '../../../components/pure-data-component';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import TextArea from '../../../components/text-area';
import UseCaseDiffBox from './use-case-diff-box';
import DataPointsGroupDiffBox from './data-points-group-diff-box';
import DataSourceDiffBox from './data-source-diff-box';
import UseCaseCategoryDiffBox from './category-diff-box';
import PersonalizationDiffBox from './personalization-diff-box';
import CompanySettingsDiffBox from './company-settings-diff-box';
import ConfirmModal from '../../../modals/confirm';
import FormField from '../../../components/form-field';
import {
  ONBOARDING_DEPLOY,
  ONBOARDING_VIEW_DEPLOY,
} from '../../../components/dashboard/onboarding';

const DEFAULT_DRAFT_ERRORS = {
  useCases: {},
  categories: {},
  dataSources: {},
  dataPointGroups: {},
};

const EXCLUDED_KEYS = ['id', 'title'];

export default function Diff({
  description,
  diff,
  draftJson,
  dataDisplayOrder,
  businessCategories,
  onInputChange,
  onDeployClick,
  deploying,
  ready,
  setTourOpen,
}) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [password, setPassword] = useState('');
  const [deployError, setDeployError] = useState(null);
  const [draftErrors, setDraftErrors] = useState(DEFAULT_DRAFT_ERRORS);
  const noChanges = Object.values(diff).every(x => {
    if (Array.isArray(x)) {
      return x.length === 0;
    }
    if (x && typeof x === 'object') {
      return Object.keys(x).length === 0;
    }
    return Boolean(x);
  });

  async function onDeploy() {
    if (password) {
      try {
        await onDeployClick({password});
        setShowConfirmModal(false);
      } catch (e) {
        setDeployError(e.message);
      }
    }
  }
  useEffect(() => {
    if (!Object.keys(diff).length || !Object.keys(draftJson).length) {
      return;
    }

    async function validate() {
      const {NewPublishedDraft} = await import(
        '@datawallet/bus-stop/lib/messages/draft'
      );
      const result = NewPublishedDraft.validate({
        body: draftTransformer(
          {
            draftJson,
            id: 'tempid',
            companyId: 'tempid',
            userId: 'tempid',
          },
          dataDisplayOrder,
        ),
      });

      if (!result.hasErrors) {
        setDraftErrors(DEFAULT_DRAFT_ERRORS);
        return;
      }

      setDraftErrors(
        result.errors.reduce(
          (acc, {dataPath, message}) => {
            const parts = dataPath.split('/').filter(Boolean);
            if (parts.length === 0 || parts.length > 3) {
              // top level missing stuff ? settings, personalization, etc?
              return acc;
            }

            const [objectName, index, faultyProp] = parts;
            const item = draftJson[objectName][index];

            if (!item || !item.id) {
              // eslint-disable-next-line no-console
              console.log('TODO: parse error?', {
                objectName,
                index,
                item,
                draftJson,
              });
              return acc;
            }

            acc[objectName][item.id] = acc[objectName][item.id] || {};
            acc[objectName][item.id][faultyProp] = message;

            return acc;
          },
          {
            useCases: {},
            categories: {},
            dataSources: {},
            dataPointGroups: {},
          },
        ),
      );
    }
    validate();
  }, [dataDisplayOrder, diff, draftJson]);

  const hasErrors = Object.keys(draftErrors).some(
    key => Object.keys(draftErrors[key]).length > 0,
  );
  return (
    <Box className={ONBOARDING_VIEW_DEPLOY.className}>
      <Box
        pad={{top: 'large', horizontal: 'large', bottom: 'medium'}}
        border={{side: 'horizontal', color: 'light-2'}}
      >
        <TextArea
          placeholder="Deployment Description"
          value={description}
          name="description"
          onChange={onInputChange}
          disabled={noChanges || !ready || hasErrors}
        />
        <Box direction="row" justify="end" pad={{vertical: 'medium'}}>
          <Box width="small">
            <Button
              className={ONBOARDING_DEPLOY.className}
              primary
              disabled={hasErrors || noChanges || !ready}
              label={
                <FormattedText
                  id="versions.deployemnt-btn"
                  defaultMessage="Deploy"
                  color="light-1"
                />
              }
              onClick={() => {
                setTourOpen(false);
                setShowConfirmModal(true);
              }}
            />
          </Box>
        </Box>
        {hasErrors && (
          <Box>
            <FormattedText
              id="versions.changes-errors"
              defaultMessage="Your draft contains some errors that prevent you from deploying this new version."
              size="medium"
              color="alert"
            />
          </Box>
        )}
      </Box>
      <Box pad={{vertical: 'medium', horizontal: 'medium'}}>
        <FormattedText
          id="versions.changes-title"
          defaultMessage="Changes"
          weight={500}
          size="xlarge"
        />
        {ready && (
          <>
            {noChanges && (
              <Box pad={{vertical: 'medium'}}> There are no changes.</Box>
            )}
            <PureDataComponent
              data={diff.categories}
              errors={draftErrors.categories}
            >
              {diff.categories.map(c => (
                <UseCaseCategoryDiffBox
                  key={c.id.newData}
                  diff={R.omit(EXCLUDED_KEYS, c)}
                  errors={draftErrors.categories[c.id.newData]}
                />
              ))}
            </PureDataComponent>
            <PureDataComponent
              data={diff.dataPointGroups}
              errors={draftErrors.categories}
            >
              {diff.dataPointGroups.map(c => (
                <DataPointsGroupDiffBox
                  key={c.id.newData}
                  diff={R.omit(EXCLUDED_KEYS, c)}
                  dataType="data points group"
                  errors={draftErrors.dataPointGroups[c.id.newData]}
                  dataSources={diff.dataSources}
                  businessCategories={businessCategories}
                />
              ))}
            </PureDataComponent>
            <PureDataComponent
              data={diff.dataSources}
              errors={draftErrors.dataSources}
            >
              {diff.dataSources.map(c => (
                <DataSourceDiffBox
                  key={c.id.newData}
                  diff={R.omit(EXCLUDED_KEYS, c)}
                  dataType="data source"
                  errors={draftErrors.dataSources[c.id.newData]}
                />
              ))}
            </PureDataComponent>
            <PureDataComponent
              data={diff.useCases}
              errors={draftErrors.useCases}
            >
              {diff.useCases.map(c => (
                <UseCaseDiffBox
                  key={c.id.newData}
                  diff={R.omit(EXCLUDED_KEYS, c)}
                  errors={draftErrors.useCases[c.id.newData]}
                />
              ))}
            </PureDataComponent>
            <PureDataComponent data={diff.personalization}>
              <PersonalizationDiffBox diff={diff.personalization} />
            </PureDataComponent>
            <PureDataComponent data={diff.settings}>
              <CompanySettingsDiffBox diff={diff.settings} />
            </PureDataComponent>
          </>
        )}
      </Box>
      {showConfirmModal && (
        <ConfirmModal
          disabled={deploying || !password}
          confirmText={deploying ? 'Deploying…' : 'Deploy'}
          cancelText="Cancel"
          onDismiss={() => setShowConfirmModal(false)}
          onConfirm={onDeploy}
          renderHeader={() => (
            <FormattedText
              size="xxlarge"
              weight="500"
              margin={{bottom: 'xsmall'}}
              id="deploy-modal-header"
              defaultMessage="Confirm with password"
            />
          )}
          renderBody={() => (
            <Keyboard onEnter={onDeploy}>
              <Box gap="large">
                <FormattedText
                  color="dark-1"
                  id="deploy-modal-body"
                  defaultMessage={`As you're about to change important information, for your security we require you to re-enter your **current** password.`}
                  as={Markdown}
                />
                <FormField
                  disabled={deploying}
                  value={password}
                  placeholder="Current password"
                  error={deployError}
                  onChange={evt => setPassword(evt.target.value)}
                  type="password"
                  autoComplete="current-password"
                  name="current-password"
                />
              </Box>
            </Keyboard>
          )}
        />
      )}
    </Box>
  );
}

Diff.defaultProps = {
  description: '',
  diff: {},
  draftJson: {},
  deploying: false,
  ready: false,
  dataDisplayOrder: {},
};

Diff.propTypes = {
  description: PropTypes.string,
  draftJson: PropTypes.shape({
    useCases: PropTypes.array,
    categories: PropTypes.array,
    dataPointGroups: PropTypes.array,
    dataSources: PropTypes.array,
    personalization: PropTypes.object,
    settings: PropTypes.object,
  }),
  diff: PropTypes.shape({
    useCases: PropTypes.array,
    categories: PropTypes.array,
    dataPointGroups: PropTypes.array,
    dataSources: PropTypes.array,
    personalization: PropTypes.object,
    settings: PropTypes.object,
    businessCategories: PropTypes.object,
  }),
  dataDisplayOrder: PropTypes.shape({
    useCases: PropTypes.array,
    categories: PropTypes.array,
    dataPointGroups: PropTypes.array,
    dataSources: PropTypes.array,
  }),
  businessCategories: PropTypes.arrayOf(PropTypes.object).isRequired,
  onInputChange: PropTypes.func.isRequired,
  onDeployClick: PropTypes.func.isRequired,
  deploying: PropTypes.bool,
  ready: PropTypes.bool,
  setTourOpen: PropTypes.func.isRequired,
};

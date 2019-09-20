import React from 'react';
import Authentication from './authentication';
import User from './user';
import Company from './company';
import Theme from './theme';
import Webhooks from './providers/webhooks';
import Trello from './providers/trello';
import UseCaseCategories from './use-case-categories';
import UseCase from './use-cases';
import DataPointsGroup from './data-points-group';
import DataSources from './data-sources';

const INTEGRATION_PROVIDERS = [Webhooks, Trello];

const ALL_PROVIDERS = [
  Authentication,
  User,
  Company,
  Theme,
  UseCaseCategories,
  UseCase,
  DataPointsGroup,
  DataSources,
  ...INTEGRATION_PROVIDERS,
];

export default function CombinedProvider(props) {
  return ALL_PROVIDERS.reduceRight(
    (children, Container) => (
      <Container.Provider>{children}</Container.Provider>
    ),
    props.children,
  );
}

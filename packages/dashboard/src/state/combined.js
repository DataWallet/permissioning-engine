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


const ALL_PROVIDERS = [
  Authentication,
  User,
  Company,
  ...INTEGRATION_PROVIDERS,
  Trello,
  Theme,
  UseCaseCategories,
  UseCase,
  DataPointsGroup,
];

export default function CombinedProvider(props) {
  return ALL_PROVIDERS.reduceRight(
    (children, Container) => (
      <Container.Provider>{children}</Container.Provider>
    ),
    props.children,
  );
}

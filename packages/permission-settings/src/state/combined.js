import React from 'react';
import Activity from './activity';
import DataPointGroups from './data-point-groups';
import Matrix from './matrix';
// import Identity from './identity';
// import Phone from './phone';
import Requests from './requests';
import UseCaseCategories from './use-case-categories';
import UseCaseCategory from './use-case-category';
import User from './user';
import Company from './company';
import Theme from './theme';
import LocalSettings from './local-settings';
import Notification from './notifications';
import UseCases from './use-cases';
import BusinessCategories from './business-categories';

const ALL_PROVIDERS = [
  Theme,
  Notification,
  Company,
  Activity,
  DataPointGroups,
  // Identity,
  // Phone,
  Requests,
  UseCaseCategories,
  UseCaseCategory,
  UseCases,
  BusinessCategories,
  Matrix,
  User,
  LocalSettings,
];

export default function CombinedProvider(props) {
  return ALL_PROVIDERS.reduce(
    (children, Container) => (
      <Container.Provider>{children}</Container.Provider>
    ),
    props.children,
  );
}

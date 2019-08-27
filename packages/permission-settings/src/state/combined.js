import React from 'react';
import Activity from './activity';
import DataPointGroups from './data-point-groups';
// import Identity from './identity';
// import Phone from './phone';
import Requests from './requests';
import UseCaseCategories from './use-case-categories';
import UseCaseCategory from './use-case-category';
import User from './user';

const ALL_PROVIDERS = [
  Activity,
  DataPointGroups,
  // Identity,
  // Phone,
  Requests,
  UseCaseCategories,
  UseCaseCategory,
  User,
];

export default function CombinedProvider(props) {
  return ALL_PROVIDERS.reduce(
    (children, Container) => (
      <Container.Provider>{children}</Container.Provider>
    ),
    props.children,
  );
}

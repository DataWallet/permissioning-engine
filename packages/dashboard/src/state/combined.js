import React from 'react';
import Authentication from './authentication';
import User from './user';
import Company from './company';
import Theme from './theme';
import Trello from './providers/trello';

const ALL_PROVIDERS = [Authentication, User, Company, Theme, Trello];

export default function CombinedProvider(props) {
  return ALL_PROVIDERS.reduceRight(
    (children, Container) => (
      <Container.Provider>{children}</Container.Provider>
    ),
    props.children,
  );
}

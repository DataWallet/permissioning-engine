import React from 'react';
import Authentication from './authentication';
import User from './user';

const ALL_PROVIDERS = [User, Authentication];

export default function CombinedProvider(props) {
  return ALL_PROVIDERS.reduce(
    (children, Container) => (
      <Container.Provider>{children}</Container.Provider>
    ),
    props.children,
  );
}

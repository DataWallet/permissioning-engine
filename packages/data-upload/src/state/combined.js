import React from 'react';
import Theme from './theme';
import Request from './request';

const ALL_PROVIDERS = [Request, Theme];

export default function CombinedProvider(props) {
  return ALL_PROVIDERS.reduceRight(
    (children, Container) => (
      <Container.Provider>{children}</Container.Provider>
    ),
    props.children,
  );
}

import React from 'react';
import {Link} from 'react-router-dom';
import {Box} from 'grommet';
import {string} from 'prop-types';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import LogoBox from '../../components/data-lookup/logo-box';

let exitLink;
if (window.location.href !== window.parent.location.href) {
  // The page is in an iframe
  exitLink = `${window.location.href}?exit`;
}

const Wait = ({companyName}) => {
  const LinkComponent = exitLink
    ? // eslint-disable-next-line jsx-a11y/anchor-has-content
      props => <a href={exitLink} {...props} />
    : props => <Link to="/" {...props} />;

  return (
    <LogoBox>
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="wait.title"
              defaultMessage="That’s it! We’re looking up your data. We’ll send you an email to let you know if we find anything."
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />

            <FormattedText
              id="wait.subtitle"
              defaultMessage="A data lookup can take up to 45 days to complete. If we find data you’ll be able to choose to download a copy or request for us to delete it."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => (
          <Box
            pad="large"
            align="end"
            border={{side: 'top', color: 'light-2', size: '1px'}}
          >
            <LinkComponent style={{textDecoration: 'none'}}>
              <Button
                primary
                pad={{horizontal: 'large'}}
                label={
                  <FormattedText
                    id="wait.btn.continue"
                    defaultMessage={
                      companyName ? 'Continue to {companyName}' : 'Ok'
                    }
                    values={{companyName}}
                    color="light-1"
                  />
                }
              />
            </LinkComponent>
          </Box>
        )}
      />
    </LogoBox>
  );
};

Wait.propTypes = {
  companyName: string.isRequired,
};

export default Wait;

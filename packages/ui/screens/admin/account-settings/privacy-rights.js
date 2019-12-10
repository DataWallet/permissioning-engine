import React, {useState} from 'react';
import PropTypes from 'prop-types';
import ReactMde from 'react-mde';
import * as Showdown from 'showdown';
import {Box} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import Content from '../../../components/permissioning-app/content';
import RoundedBox from '../../../components/rounded-box';
import 'react-mde/lib/styles/css/react-mde-all.css';

const converter = new Showdown.Converter({
  tables: true,
  simplifiedAutoLink: true,
  strikethrough: true,
  tasklists: true,
});

export default function Privacy({onSubmit, onChange, privacy}) {
  const [selectedTab, setSelectedTab] = useState('write');
  return (
    <Content>
      <RoundedBox
        render={() => (
          <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
            <Box direction="row" justify="between">
              <FormattedText
                id="privacy-settings.title"
                defaultMessage="Privacy Rights"
                size="xxlarge"
                weight={500}
              />
            </Box>
            <ReactMde
              value={privacy}
              onChange={onChange}
              selectedTab={selectedTab}
              onTabChange={tab => setSelectedTab(tab)}
              generateMarkdownPreview={markdown =>
                Promise.resolve(converter.makeHtml(markdown))
              }
            />
            <Box align="end">
              <Box width="94px">
                <Button
                  primary
                  onClick={onSubmit}
                  label={
                    <FormattedText
                      id="privacy-settings.save"
                      defaultMessage="Save"
                      color="light-1"
                    />
                  }
                />
              </Box>
            </Box>
          </Box>
        )}
        contentBoxStyle={{width: 'xlarge'}}
      />
    </Content>
  );
}

Privacy.defaultProps = {
  privacy: '',
};

Privacy.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  onChange: PropTypes.func.isRequired,
  privacy: PropTypes.string,
};

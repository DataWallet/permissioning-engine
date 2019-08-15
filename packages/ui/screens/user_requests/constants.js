/* eslint-disable import/prefer-default-export */
import React from 'react';
import {Checkmark} from 'grommet-icons';

export const STATUS_MAP = {
  'in_progress': {statusColor: 'dark-2', background: 'light-2', statusText: 'In progress', descriptionColor: 'dark-2', statusDescription: 'Your lookup request can take up to 7 days to process.', translationId: 'in-progress'},
  'no_data_found': {statusColor: 'light-1', background: 'alert', statusText: 'No data found', icon: <Checkmark size="small" />, statusDescription: 'Lookup completed with no data found', translationId: 'no-data-found'},
  'data_found': {statusColor: 'light-1', background: 'primary', statusText: 'Data found', statusDescription: 'Your data was found added to your Datawallet', translationId: 'data-found'},
  'ready': {statusColor: 'light-1', background: 'primary', statusText: 'Ready', icon: <Checkmark size="small" color="light-1"/>, statusDescription: 'Data download created', translationId: 'ready'},
  'deleted': {statusColor: 'light-1', background: 'alert', statusText: 'Data deleted', icon: <Checkmark size="small"/>, statusDescription: 'Data permanently deleted', translationId: 'deleted'},
};

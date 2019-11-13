/* eslint-disable import/prefer-default-export */
import React from 'react';
import {Checkmark, Close} from 'grommet-icons';
import {STATUSES} from '@datawallet/constants/cosmos';

export const STATUS_MAP = {
  [STATUSES.PENDING]: {
    statusColor: 'dark-2',
    background: 'light-2',
    statusText: 'In progress',
    descriptionColor: 'dark-2',
    statusDescription:
      'Your data {action} can take up to 45 days to process. Please be patient.',
    translationId: 'in-progress',
  },
  [STATUSES.NO_DATA_FOUND]: {
    statusColor: 'light-1',
    background: 'alert',
    statusText: 'No data found',
    icon: <Checkmark size="small" color="light-1" />,
    statusDescription: 'Lookup completed with no data found',
    translationId: 'no-data-found',
  },
  [STATUSES.DATA_FOUND]: {
    statusColor: 'light-1',
    background: 'primary',
    statusText: 'Data found',
    statusDescription: 'Your data was found',
    translationId: 'data-found',
  },
  [STATUSES.DOWNLOAD_READY]: {
    statusColor: 'light-1',
    background: 'primary',
    statusText: 'Ready',
    icon: <Checkmark size="small" color="light-1" />,
    statusDescription: 'Data download created',
    translationId: 'ready',
  },
  [STATUSES.DELETED]: {
    statusColor: 'light-1',
    background: 'alert',
    statusText: 'Data deleted',
    icon: <Checkmark size="small" color="light-1" />,
    statusDescription: 'Data permanently deleted',
    translationId: 'deleted',
  },
  [STATUSES.ERROR]: {
    statusColor: 'light-1',
    background: 'primary',
    statusText: 'Error',
    icon: <Close size="small" color="light-1" />,
    statusDescription: 'Unable to complete data request',
    translationId: 'error',
  },
};

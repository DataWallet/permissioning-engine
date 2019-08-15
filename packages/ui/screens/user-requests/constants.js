/* eslint-disable import/prefer-default-export */
import React from 'react';
import {Checkmark} from 'grommet-icons';

export const IN_PROGRESS = 'in_progress';
export const NO_DATA_FOUND = 'no_data_found';
export const DATA_FOUND = 'data_found';
export const READY = 'ready';
export const DELETED = 'deleted';

export const LOOK_UP = "look_up";
export const DOWNLOAD = "download";

export const STATUS_MAP = {
  [IN_PROGRESS]: {statusColor: 'dark-2', background: 'light-2', statusText: 'In progress', descriptionColor: 'dark-2', statusDescription: 'Your lookup request can take up to 7 days to process.', translationId: 'in-progress'},
  [NO_DATA_FOUND]: {statusColor: 'light-1', background: 'alert', statusText: 'No data found', icon: <Checkmark size="small" />, statusDescription: 'Lookup completed with no data found', translationId: 'no-data-found'},
  [DATA_FOUND]: {statusColor: 'light-1', background: 'primary', statusText: 'Data found', statusDescription: 'Your data was found added to your Datawallet', translationId: 'data-found'},
  [READY]: {statusColor: 'light-1', background: 'primary', statusText: 'Ready', icon: <Checkmark size="small" color="light-1"/>, statusDescription: 'Data download created', translationId: 'ready'},
  [DELETED]: {statusColor: 'light-1', background: 'alert', statusText: 'Data deleted', icon: <Checkmark size="small"/>, statusDescription: 'Data permanently deleted', translationId: 'deleted'},
};

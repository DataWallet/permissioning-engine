import {CloudFront} from 'aws-sdk';

/**
 * @param {string} bucket
 */
export default async function findDistribution(bucket) {
  // trim any s3://
  if (bucket.includes('://')) {
    const index = bucket.indexOf('://');
    // eslint-disable-next-line no-param-reassign
    bucket = bucket.substr(index);
  }

  const cf = new CloudFront();
  let distribution = null;
  let Marker;
  while (!distribution) {
    const {
      DistributionList: {IsTruncated, NextMarker, Items},
    } = await cf.listDistributions({Marker}).promise(); // eslint-disable-line no-await-in-loop

    distribution = Items.find(({Origins: {Items: origins}}) =>
      origins.find(origin => origin.DomainName.startsWith(bucket)),
    );

    if (distribution || !IsTruncated) {
      break;
    } else {
      Marker = NextMarker;
    }
  }

  return distribution;
}

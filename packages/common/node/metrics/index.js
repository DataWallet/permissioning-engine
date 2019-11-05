import {CloudWatch} from 'aws-sdk';
import {isLive} from '@datawallet/constants/environment';

const cw = new CloudWatch({region: 'eu-central-1'});

const Namespace = 'datawallet';

export default function CloudwatchWrapper({serviceName}) {
  const dimensions = [{Name: 'By service', Value: serviceName}];

  /**
   * @param {string} metricName
   * @param {number} value the value in milliseconds to track
   */
  const timing = (metricName, value) => {
    if (!isLive) {
      return Promise.resolve();
    }

    return cw
      .putMetricData({
        MetricData: [
          {
            MetricName: metricName,
            Unit: 'Milliseconds',
            Dimensions: dimensions,
            Value: value,
          },
        ],
        Namespace,
      })
      .promise();
  };

  return {
    timing,
    /**
     * @param {string} metricName
     * @param {Function} fn the function to time
     */
    async timer(metricName, fn) {
      const now = Date.now();
      const result = await fn();
      timing(metricName, Date.now() - now);
      return result;
    },
    /**
     * @param {string} metricName
     */
    count(metricName) {
      if (!isLive) {
        return Promise.resolve();
      }

      return cw
        .putMetricData({
          MetricData: [
            {
              MetricName: metricName,
              Unit: 'Count',
              Timestamp: new Date(),
              Dimensions: dimensions,
              Value: 1,
            },
          ],
          Namespace,
        })
        .promise();
    },
  };
}

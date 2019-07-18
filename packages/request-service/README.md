# `request-service`

> TODO: description

## Usage

First, copy `.env-template` file as `.env` and fill the empty values with keys from AWS SES and Twilio.

NB: to test phone features without crediting the twilio account, use the Test keys they give you in their console. Then, use the test credentials you can find here: https://www.twilio.com/docs/iam/test-credentials and put them as `TWILIO_NUMBER` in `.env` according to what you want to test.

Finally, run `yarn start` to build the server.

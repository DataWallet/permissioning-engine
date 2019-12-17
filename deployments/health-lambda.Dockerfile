FROM node:10-alpine

# Install C and wget
RUN apk --no-cache add zip curl && \
  npm install --quiet lerna -g && \
  curl -sfL https://install.goreleaser.com/github.com/tj/node-prune.sh | sh -s -- -b /bin/

WORKDIR /usr/src/app

COPY package.json lerna.json ./
COPY yarn.lock ./
COPY ./packages/health-lambda ./packages/health-lambda
COPY ./packages/common ./packages/common
COPY ./packages/constants ./packages/constants
COPY ./packages/bus-stop ./packages/bus-stop

RUN lerna bootstrap \
  --scope=@datawallet/health-lambda \
  --scope=@datawallet/constants \
  --scope=@datawallet/common \
  --scope=@datawallet/bus-stop \
  && /bin/node-prune

ARG OUTPUT_FILENAME

RUN zip -r9q ${OUTPUT_FILENAME}.zip .

CMD cp *.zip /artifacts

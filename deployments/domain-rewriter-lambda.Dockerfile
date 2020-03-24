FROM node:12-alpine

# Install C and wget
RUN apk --no-cache add zip curl && \
  npm install --quiet lerna -g && \
  curl -sfL https://install.goreleaser.com/github.com/tj/node-prune.sh | sh -s -- -b /bin/

WORKDIR /usr/src/app

# COPY package.json lerna.json ./
# COPY yarn.lock ./
COPY ./packages/domain-rewriter-lambda ./packages/domain-rewriter-lambda

RUN cd packages/domain-rewriter-lambda \
  && yarn \
  # --scope=@datawallet/domain-rewriter-lambda \
  && /bin/node-prune

ARG OUTPUT_FILENAME

RUN zip -r9q ${OUTPUT_FILENAME}.zip .

RUN ls

CMD cp *.zip /artifacts

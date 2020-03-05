FROM node:12-alpine

RUN apk --no-cache add --virtual .gyp --virtual native-deps \
  git g++ gcc libgcc libstdc++ linux-headers make python curl && \
  npm install --quiet node-gyp lerna -g && \
  curl -sfL https://install.goreleaser.com/github.com/tj/node-prune.sh | sh -s -- -b /bin/

WORKDIR /usr/src/app

COPY package.json lerna.json ./
COPY yarn.lock ./
COPY ./packages/stripe-service ./packages/stripe-service
COPY ./packages/admin-service ./packages/admin-service
COPY ./packages/common ./packages/common
COPY ./packages/constants ./packages/constants
COPY ./packages/bus-stop ./packages/bus-stop

RUN lerna bootstrap \
  --scope=@datawallet/admin-service \
  --scope=@datawallet/stripe-service \
  --scope=@datawallet/constants \
  --scope=@datawallet/common \
  --scope=@datawallet/bus-stop \
  && /bin/node-prune

FROM node:12-alpine

COPY --from=0 /usr/src/app .

CMD ["npm", "--prefix", "packages/stripe-service", "start"]

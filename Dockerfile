FROM docker.com/nodejs:14

COPY mytoken /tmp/deploy/mytoken
ENV HJ_PATH /var/lib/health-jack

RUN mkdir -p $HJ_PATH

WORKDIR $HJ_PATH

RUN set -x \
    && get-deps -r tianon/gosu -f gosu-amd64 -s gh -v 1.10

COPY . $HJ_PATH

RUN export GHE_TOKEN=$(cat mytoken) \
    && create-user health-jack \
    && chown -R health-jack:health-jack $HJ_PATH 

RUN yarn \
    && yarn build \
    && yarn test \
    && yarn cache clean

COPY entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

RUN chmod -R 755 /var/lib/health-jack/dist/client/build

ENTRYPOINT ["entrypoint.sh"]

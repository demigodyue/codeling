#!/bin/sh
# Starts the Lambda version of the runner in AWS's own simulator, as strict as Lambda is: a normal user, files that can't be changed,
# no rights, no internet. Then tests it. Usage: sh runner/test/lambda.sh   (needs Docker)
set -e
cd "$(dirname "$0")/../.."
docker build -q -t codeling-lambda -f runner/Dockerfile --target lambda . >/dev/null
rie=$(docker create public.ecr.aws/lambda/provided:al2023)
docker cp -q "$rie:/usr/local/bin/aws-lambda-rie" /tmp/codeling-rie
docker rm "$rie" >/dev/null
KEY=$(head -c 32 /dev/urandom | od -An -tx1 | tr -d " \n")
docker network create --internal codeling-lambda >/dev/null 2>&1 || true
trap 'docker rm -f codeling-lambda >/dev/null 2>&1; docker network rm codeling-lambda >/dev/null 2>&1' EXIT
docker rm -f codeling-lambda >/dev/null 2>&1 || true
docker run -d --name codeling-lambda --network codeling-lambda --user 993:990 --read-only --cap-drop ALL --security-opt no-new-privileges \
  --tmpfs /tmp:mode=1777,size=512m,exec --memory 2g --memory-swap 2g --cpus 1.2 --pids-limit 1024 -e AWS_LAMBDA_FUNCTION_TIMEOUT=60 -e AWS_SECRET_ACCESS_KEY=not-for-learners -e KEY="$KEY" \
  -v /tmp/codeling-rie:/rie:ro --entrypoint /rie codeling-lambda /opt/lambda-node --disable-sigusr1 src/lambda.ts >/dev/null
docker run --rm --network codeling-lambda -v "$PWD/runner:/runner:ro" -w /runner -e KEY="$KEY" -e LAMBDA=http://codeling-lambda:8080/2015-03-31/functions/function/invocations \
  node:26-trixie-slim node --test test/lambda.test.ts || { docker logs --tail 40 codeling-lambda; exit 1; }

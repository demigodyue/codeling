# The box that runs learners' code. Every language is installed here, trimmed to what one small program needs.
FROM golang:1.27-trixie AS go
# Compile the standard library once. Each run then needs only the compiler and the linker, not the whole go tool.
RUN mkdir -p /opt/go/std && cd /tmp && i=0 \
 && go list -export -f '{{if .Export}}{{.ImportPath}} {{.Export}}{{end}}' std | while read -r name file; do \
      i=$((i+1)); cp "$file" "/opt/go/std/$i.a"; echo "packagefile $name=/opt/go/std/$i.a" >> /opt/go/importcfg; done \
 && for t in compile link; do cp "$(go tool -n $t)" /opt/go/; done

FROM rust:1-slim-trixie AS rust
RUN cp -a "$(rustc --print sysroot)" /opt/rust && rm -rf /opt/rust/share /opt/rust/bin/cargo* /opt/rust/bin/*clippy* /opt/rust/bin/rustdoc

FROM eclipse-temurin:25-jdk AS java
RUN jlink --add-modules java.base,jdk.compiler --strip-debug --no-man-pages --no-header-files --output /opt/jre && /opt/jre/bin/java -Xshare:dump

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS dotnet
RUN mkdir -p /opt/dotnet/shared && cd /usr/share/dotnet && cp -a dotnet host /opt/dotnet/ && cp -a shared/Microsoft.NETCore.App /opt/dotnet/shared/ \
 && cp -a sdk/*/Roslyn/bincore /opt/dotnet/csc && cp -a packs/Microsoft.NETCore.App.Ref/*/ref/net10.0 /opt/dotnet/ref && rm -f /opt/dotnet/ref/*.xml \
 && for f in /opt/dotnet/ref/*.dll; do echo "-r:$f"; done > /opt/dotnet/refs.rsp \
 && v=$(ls shared/Microsoft.NETCore.App) && echo "{\"runtimeOptions\":{\"tfm\":\"net10.0\",\"framework\":{\"name\":\"Microsoft.NETCore.App\",\"version\":\"$v\"},\"configProperties\":{\"System.Globalization.Invariant\":true}}}" > /opt/dotnet/main.runtimeconfig.json

FROM node:26-trixie-slim AS typescript
WORKDIR /opt/ts
COPY runner/tools/package.json runner/tools/package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:26-trixie-slim AS box
RUN apt-get update && apt-get install -y --no-install-recommends gcc g++ libc6-dev php-cli php-mbstring && rm -rf /var/lib/apt/lists/*
COPY --from=go /opt/go /opt/go
COPY --from=rust /opt/rust /opt/rust
COPY --from=java /opt/jre /opt/java
COPY --from=dotnet /opt/dotnet /opt/dotnet
COPY --from=typescript /opt/ts /opt/ts
COPY runner/tools/Usings.cs /opt/dotnet/
WORKDIR /runner
COPY runner/package.json ./
COPY runner/src ./src
ENV NODE_ENV=production

# For AWS Lambda. Its node may be started but not read, so the system keeps its memory and settings closed to learners' programs.
FROM box AS lambda
RUN install -m 0711 /usr/local/bin/node /opt/lambda-node
# The first time, Lambda fetches the big compilers from far away. That takes a while.
ENV WORK_DIR=/tmp/work RUN_MS=10000 BUILD_MS=40000
ENTRYPOINT ["/opt/lambda-node", "--disable-sigusr1", "src/lambda.ts"]

# For the containers. This one has to stay last: it is what "docker compose build" makes.
FROM box AS server
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s CMD ["node", "src/health.ts"]
CMD ["node", "src/server.ts"]

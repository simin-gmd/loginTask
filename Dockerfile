FROM git.faramaham.com:5050/shared/docker_repository/node:20-alpine

RUN mkdir -p /app
WORKDIR /app

COPY . /app
RUN npm install
RUN npm run build
#RUN npm run generate 

EXPOSE 3000
ENV NUXT_HOST=0.0.0.0
ENV NUXT_PORT=3000


CMD [ "npm","run", "preview" ]

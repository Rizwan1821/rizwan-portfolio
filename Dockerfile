FROM node:24-alpine

# set working directory
WORKDIR /app

# install app dependencies
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

# add app
COPY . ./

ENV HOST=0.0.0.0
EXPOSE 3000

# start app
CMD ["npm", "start"]
from fleek/next-js

WORKDIR /project

COPY . .

RUN npm install

EXPOSE 3000
CMD ['npm', 'run', 'dev']

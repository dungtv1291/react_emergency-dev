# 1단계: 빌드 단계
FROM node:18 AS build

WORKDIR /app
COPY package*.json ./

# 환경파일 복사
COPY .env.dev .env

RUN npm install
COPY . .
RUN npm run build -- --mode dev

# 2단계: 배포용 Nginx 이미지
FROM nginx:alpine

# Nginx 설정 복사 (optional)
COPY nginx.conf /etc/nginx/nginx.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

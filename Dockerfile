# Укажите базовый образ
FROM node:16

# Установите рабочую директорию
WORKDIR /app

# Копируйте package.json и package-lock.json
COPY package*.json ./

# Установите зависимости
RUN npm install

# Копируйте все файлы приложения
COPY . .

# Соберите приложение для продакшена
RUN npm run build

# Укажите порт, который будет использоваться приложением
EXPOSE 5173

# Запустите приложение
CMD ["npm", "run", "preview"]

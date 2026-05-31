# Use a lightweight Node.js image to run Vite
FROM node:18-alpine

WORKDIR /app

# We don't have package.json generated properly due to windows permissions.
# We will just copy the files and install vite manually in the container.
COPY . .

# Initialize package.json and install vite if it's missing
RUN npm init -y && npm install vite

EXPOSE 5173

# Start Vite dev server on all network interfaces
CMD ["npx", "vite", "--host", "0.0.0.0"]

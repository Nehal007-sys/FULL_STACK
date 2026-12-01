# Practical 10: Connect Express Application to MongoDB

## 🎯 Aim
To connect a Node.js and Express.js application with MongoDB using Mongoose.

## 📚 Introduction
MongoDB is a NoSQL database that stores data in flexible, JSON-like documents. It is commonly used with Node.js applications to store and manage application data.

In this practical, a MongoDB database is connected to an Express application using Mongoose. The database connection is configured to allow the application to interact with MongoDB.

## 🛠️ Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- dotenv

## 📋 Practical Tasks
- Create a Node.js and Express application.
- Install Mongoose and dotenv.
- Connect the application to MongoDB.
- Configure the MongoDB connection string using environment variables.
- Verify the database connection.

## 🚀 Implementation

### 1. Install Dependencies

```bash
npm install express mongoose dotenv
```

### 2. Configure Environment Variables

Create a `.env` file and store the MongoDB connection string.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 3. Connect to MongoDB
Use Mongoose to connect the Express application to MongoDB.

### 4. Start the Server
Run the application and verify that the MongoDB connection is successful.

## ▶️ How to Run the Project

1. Open the project folder in VS Code.
2. Open the terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure the `.env` file with your MongoDB connection string.
5. Start the server:

   ```bash
   node server.js
   ```

## 📖 Learning Outcomes
- Understanding MongoDB connectivity.
- Connecting Express.js with MongoDB.
- Using Mongoose for database connectivity.
- Using environment variables with dotenv.
- Understanding backend database integration.

## 👩‍💻 Author
**Bhumi Parmar**  
MCA Student

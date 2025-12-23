# React + Vite

# MERN CRUD Backend (MongoDB + Node + Express)

This project is a simple **CRUD (Create, Read, Update, Delete)** backend application using **Node.js, Express.js, and MongoDB (Mongoose)**.  
It connects to a local MongoDB instance and performs CRUD operations on a single collection.

---

## 📌 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- Nodemon (dev)

---

## 📂 Project Structure

mern-crud/
│
├── backend/
│ ├── server.js
│ ├── package.json
│ ├── config/
│ │ └── db.js
│ ├── models/
│ │ └── First.js
│ └── routes/
│ └── firstRoutes.js
│
└── README.md

---

## 🔗 MongoDB Configuration

- **MongoDB Base URL**

---

## 🔗 MongoDB Configuration

- **MongoDB Base URL**
  mongodb://localhost:27017/

- **Database Name**
  firstdb

- **Collection Name**
  firstCollection

MongoDB automatically creates the database and collection when the first document is inserted.

---

## 📄 Data Model (Document Structure)

Each document stored in `firstCollection` looks like this:
\_id: ObjectId (auto-generated)
name: String
age: Number
message: String
phone: Number

---

## 🚀 Step-by-Step Setup (From Scratch)

---

### Step 1: Prerequisites

Make sure the following are installed and running:

- Node.js
- MongoDB (running on port 27017)

Check:

```bash
node -v
mongod --version


Step 2: Backend Setup
mkdir backend
cd backend
npm init -y
```

Step 3: Install Dependencies
npm install express mongoose cors
npm install nodemon --save-dev

Step 4: MongoDB Connection
File: backend/config/db.js
Connects Node.js to MongoDB using:
mongodb://localhost:27017/firstdb

Step 5: Create Mongoose Model

File: backend/models/First.js

Maps schema to collection:

firstCollection

Step 6: Create CRUD Routes

File: backend/routes/firstRoutes.js

Available APIs:

Method Endpoint Description
POST /api/first Create a document
GET /api/first Read all documents
PUT /api/first/:id Update document by ID
DELETE /api/first/:id Delete document by ID
Step 7: Server Entry Point

File: backend/server.js

Starts Express server

Connects MongoDB

Registers routes

Enables JSON parsing and CORS

Step 8: Run the Server
npm run dev

Server will run at:

http://localhost:5000

🔁 CRUD Operation Flow
CREATE

Client sends data via POST request

Express receives request

Mongoose inserts document into:

firstdb.firstCollection

MongoDB generates \_id

Saved document returned

READ

Client sends GET request

Express fetches all documents

MongoDB returns data

Response sent to client

UPDATE

Client sends PUT request with \_id

Express finds document by \_id

MongoDB updates the document

Updated data returned

DELETE

Client sends DELETE request with \_id

Express deletes the document

MongoDB removes it permanently

Success response returned

🧪 API Testing Example
Create (POST)
POST http://localhost:5000/api/first

{
"name": "md sohail alam",
"age": 25,
"message": "please bring this order as soon as possible",
"phone": 99999999234
}

⚠️ Important Notes

Database name is defined in the MongoDB connection string

Collection name is defined in the Mongoose model

\_id is required for update and delete operations

MongoDB is schema-less, Mongoose adds structure

APIs follow REST standards

🎯 Interview Summary (One Line)

This project uses Node.js and Express to build REST APIs, Mongoose to connect MongoDB, and performs CRUD operations on the firstCollection inside the firstdb database.

✅ Status

✔ MongoDB connected
✔ CRUD operations working
✔ Clean folder structure
✔ Ready for React or Postman

➕ Future Enhancements

React frontend

Input validation

Error handling

Authentication (JWT)

Deployment

Author: Md Sohail Alam

---

If you want next 👇  
✅ **React README (frontend)**  
✅ **API documentation version**  
✅ **Interview Q&A from this project**  
✅ **Convert this README to PDF**

Just tell me 👍

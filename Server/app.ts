import dotenv from "dotenv";

import express from "express"; // Step-1: import express framework after installation

import mongoose from "mongoose"; // Step-9: import mongoose after installation to be able to connect to mongoDB

import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import cors from "cors";

const app = express(); // Step-2: Activate express and put in a container called app

dotenv.config();

const port = 2100; // Step-3: Define the port number for the server .. it can be any number as long as its four digits, and dont use same port number on your laptop

app.use(cors());

import taskRouter from "./routes/taskRouter";

app.use(express.json());

app.use("/api/task", taskRouter);

// Step-4: go to package.json under script and put "dev": nodemon app.ts to allow npm run dev work

//  Step-6: connect to mongoDB
//  Step-7: to connect to mongoDB first install mongoose
// Step-8: Listen to the server after writing npm run dev
const start = async () => {
  await mongoose.connect(process.env.MONGO_URI!);

  console.log("Database connected successfully");

  app.listen(port, () => {
    console.log(`server is running on ${port}`);
  }); //Step-5: listen to the server after writing npm run dev
};

start();


// mosesadebayour_db_user
// BSMSYwtPvCcudNTt
// mongodb+srv://mosesadebayour_db_user:BSMSYwtPvCcudNTt@cluster0.x53jglm.mongodb.net/?appName=Cluster0

// Server file: this is where you run your server and connect to your database ==> from app.js ==> the model file

// Model files: this is used to define our data structure that will enter our database ==> from the model file we go to the ==> controller file

// Controller FIles(business logic): this is used to define what happens betweem request and response. ==> from the controller files we goto thr Route files

// Route Files: this defines the request type and the route for that particular request type. from here back to the father ==> server file(app.js)

// other files includes: middleware files, utility files etc.

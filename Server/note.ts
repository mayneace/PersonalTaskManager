// BACKEND NOTE
// WHAT IS BACKEND?
//  This refers to the part of a website that operates on the server side, behind the scenes.
// Responsible for managing and processsing the data, handling business logic and performing tasks the frontend cannot handle.

// WHAT DO WE USE BACKEND FOR?
// 1. SERVER: The backend runs on a server, which can be a single computer/laptop, a cluster of computers or super computers which houses the website/webapps.
// 2. DATABASE: The backend interacts with database to store and retrieve data. This includes user information, content, and other data necessary for the website functionality. (e.g MONGODB)
// 3. Serverside Programming Language: JavaScript/ TypeScript (Node/{Framework: Express}), Python(Django), PHP(Laravel)
// 4. API: (Application programming interface) The backend can expose APIs that the Frontend uses to request and send data.
// 5. AUTHENTICATION AND AUTHORIZATION: the backend manages users authentication (Verifying identity)  and authorization(Granting access to resources based on permissions).
// 6. SECURITY: The Backend implements security measures to protect data and ensures that the application is safe from vulnerabilities.

// TOOLS USED FOR BACKEND DEVELOPMENT
// VS CODE(CODE EDITOR)
// DATABASE: MONGODB, MYSQL, POSTGRESQL, NOSQL.
// LANGUAGES: NODE..... EXPRESS
// TESTERS: POSTMAN

// REQUEST AND RESPONSE:
// REQUEST: 5 TYPES OF REQUEST
// 1. POST REQUEST:: Users sending their information to a server e.g Login, Sign-Up, Input Etc
// 2. GET REQUEST:: Retrieves data from the server/database
// 3. DELETE REQUEST:: Log-out, Delete Account, Delete A Post.
// 4 Patch Request:: to edit a data that has already been posted.
// 5. Put Request:: to update a data that has already been posted.

// RESPONSE
// GOOD RESPONSE
// STATUS CODE

// BACKEND FLOW
// STEP 1: APP.TS, INDEX.TS, MAIN.TS: This is where you run your server and connect to your database
// STEP 2: You create a model folder: this is where you define the structure of the data that will be stored in you database
// STEP 3: You create the controller folder: where the business logic happens... where you define what happens between request and response
// STEP 4: You create the route folder: This is where you define your request route
// STEP 5: You bring everything back to your server file... nest the route in app.ts
// STEP 6: Other folder you might create depending of the scale of the project: 1. UTILS FOLDER(UtILITIES), MIDDLEWARE FOLDER ETC

// npm i --save-dev @types/express


// CORS
// AXIOS 
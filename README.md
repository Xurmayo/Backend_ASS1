# Backend_ASS1
## Project Description:
This project is a simple backend application built using Node.js and Express.
It demonstrates how to create an HTTP server, define API routes, and implement basic CRUD (Create, Read, Update, Delete) operations using a JSON file (`data.json`) as storage.
All API endpoints are tested using Postman.As for the future use, I will be continuing my project from FrontEnd online restaurant.I have added basic CRUD functions to help you navigate.

## How to Install Dependencies:
1. Make sure Node.js is installed.
2. Open a terminal in the project folder.
3. Run the following command: "npm install" without the commas

## How to Run the Server
Start the server using:
node server.js

If the server starts successfully, you will see:
Server running on http://localhost:3000

List of API Routes:
Demo: 
GET	/ -	Returns server status text
GET	/hello -	Returns a greeting message
GET	/time -	Returns current server time
GET	/status	- Returns server status (200 OK)

CRUD:
GET	/objects - Get all objects
POST	/objects - Create a new object
PUT	/objects/:id - Update object by ID
DELETE	/objects/:id - Delete object by ID

## Example Postman Requests:
1.Get all objects : Method - GET & URL - http://localhost:3000/objects

2.POST create new objects : Method - POST  , Body (JSON):
{
  "name": "Buy milk"
}

3.PUT update object : Method - PUT , URL - http://localhost:3000/objects/1 and Body(JSON): 
{
  "name": "Buy bread"
}

DELETE object : Method - DELETE , URL - http://localhost:3000/objects/1 and you should get  success:true as  a response 

(c) Amangeldi Alisher all rights reserved

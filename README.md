1. Clone the Repository
git clone https://github.com/ulrichr7/workconnect.git
cd workconnect

2. Backend Setup (Node.js + Express + Prisma)

Step 1: Navigate to the backend folder
cd workconnect-backend

Step 2: Install dependencies
npm install

Step 3: Set up environment variables
Create a .env file in the workconnect-backend folder with the following:
DATABASE_URL="postgresql://yourusername:yourpassword@localhost:5432/workconnect"
JWT_SECRET="your_jwt_secret_key"
Replace the values accordingly based on your PostgreSQL setup.

Step 4: Set up the database
Make sure PostgreSQL is running and create a database named workconnect.

Then run:
npx prisma db push
This creates the tables in your database.

Step 5: Start the backend server
node index.js
The backend should be running at:
http://localhost:5000

3. Frontend Setup (React + Vite + Tailwind CSS)
Step 1: Open a new terminal and go to the frontend folder
cd ../workconnect-frontend

Step 2: Install dependencies
npm install

Step 3: Configure environment variable
Create a .env file inside workconnect-frontend and add:
VITE_API_BASE_URL=http://localhost:5000

Step 4: Run the frontend
npm run dev
The frontend will be available at:
http://localhost:5173

4. Testing the Application
Sign up a user
Go to http://localhost:5173/signup

Fill out the form to register

Log in
Go to http://localhost:5173/login

Enter your credentials to log in

Post a Job
Go to /post-job (You must be logged in)

Fill out the form to post a new job

API Routes (Backend):
Method	Endpoint	Description
POST	/api/auth/register	Register new user
POST	/api/auth/login	Login and get JWT token
POST	/api/jobs	Create job (auth required)
GET	/api/jobs	Get all jobs

Technologies Used:
Frontend: React, Vite, Tailwind CSS

Backend: Node.js, Express, Prisma

Database: PostgreSQL

Authentication: JWT

Deployment: Vercel (Frontend), Render (Backend)

Contacts:
Built by Ulrich RUKAZAMBUGA
Email: u.rukazambu@alustudent.com

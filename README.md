Bantay Barangay: Incident Record and Management System

About the Project
Bantay Barangay is a web-based system designed to help barangay officials manage and monitor reported incidents. It provides a simple way to record incident reports, view submitted reports, update their status, and keep incident information organized.
The system aims to make incident recording easier, faster, and more organized.

Features

- Dashboard – Displays a summary of all incident reports.
- Submit Incident Report – Allows users to submit new incident reports.
- View Reports – Displays the recorded incident reports.
- Update Report Status – Allows the status of an incident to be changed.
- Delete Reports – Allows the removal of incident records.
- Incident Monitoring – Helps monitor pending, in-progress, and resolved incidents.
- Database Connection – Stores and retrieves incident records using Supabase.

 Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development tool |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Supabase | Database hosting |
| PostgreSQL | Database management |
| GitHub | Source code storage |
| Vercel | Frontend deployment |
| Render | Backend deployment |

 Project Structure

text
bantay-barangay-react/
│
├── react-frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── ...
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md

 Installation and Setup
 Requirements

Before running the system, make sure you have installed:

- Node.js
- Visual Studio Code
- Git
- A Supabase account

1. Clone the Repository

Open your terminal and enter:

bash
git clone https://github.com/bsapelledo367pbox-png/bantay-barangay-react.git

Go to the project folder:

bash
cd bantay-barangay-react

2. Set Up the Backend

Open the server folder:

bash
cd server

Install the required packages:

bash
npm install

Create a `.env` file inside the `server` folder and add:

env
PORT=5000
DATABASE_URL=
DATABASE_SSL=true

Start the backend:

bash
npm start
3. Set Up the Frontend

Open another terminal in Visual Studio Code.

Go to the frontend folder:
bash
cd react-frontend

Install the required packages:
bash
npm install


env
VITE_API_URL=http://localhost:5000


Start the React application:

bash
npm run dev

Open the local website using the address shown in your terminal, usually:

text
http://localhost:5173


API Endpoints

The backend provides the following API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reports` | Retrieves all incident reports |
| POST | `/api/reports` | Adds a new incident report |
| PUT | `/api/reports/:id` | Updates an incident report |
| DELETE | `/api/reports/:id` | Deletes an incident report |

Incident Report Information

The system uses the following information when recording an incident:

- Reporter Name
- Contact Number
- Incident Type
- Description
- Barangay
- Incident Status

Deployment

The system uses the following platforms for online deployment:

- Frontend: Vercel
- Backend: Render
- Database: Supabase

Deployment Links

- Frontend: (https://bantay-barangay-react.vercel.app/)
- Backend: https://bantay-barangay-api.onrender.com
- GitHub Repository: https://github.com/bsapelledo367pbox-png/bantay-barangay-react

Project Purpose

The purpose of Bantay Barangay is to provide a simple and organized way of managing barangay incident records. It helps make the recording, updating, and monitoring of incidents easier for barangay officials.

Developers

Developed as an academic project for educational purposes.

License

This project is created for educational purposes.

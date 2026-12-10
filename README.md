```markdown
# Osumare Marketing Solutions | Full Stack Developer Intern Assignment

This repository contains both the **Frontend** and **Backend** assignments completed for the Full Stack Developer Intern position at **Osumare Marketing Solutions Pvt. Ltd.**

The project includes a responsive real estate landing page developed using HTML, CSS, and JavaScript, along with a Task Management RESTful API developed using Node.js and Express.js.

---

## Repository Structure

```text
Osumare-FullStack-Assignment/
│
├── osumare-frontend-landing-page/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── assets/
│   └── README.md
│
├── osumare-backend-tasks-api/
│   ├── data/
│   │   └── tasksStore.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── routes/
│   │   └── tasks.js
│   ├── server.js
│   ├── package.json
│   ├── API_DOCS.md
│   ├── REPORT.md
│   ├── postman_collection.json
│   └── README.md
│
└── README.md

```

---

# 1. Frontend Assignment: Responsive Landing Page

### Overview

A responsive real estate landing page developed based on the provided Figma design using semantic HTML5, CSS3, and Vanilla JavaScript.

### Technologies Used

* HTML5
* CSS3
* JavaScript
* SVG Illustrations

### Key Features

* **Responsive Design:** Adapts to desktop, tablet (up to 992px), and mobile (up to 640px) screen sizes.
* **Performance Optimization:** Uses lightweight local SVG illustrations and lazy loading for below-the-fold images.
* **Accessibility:** Includes semantic HTML landmarks, skip-to-content navigation, keyboard focus styles, and ARIA attributes.
* **FAQ Accordion:** Interactive frequently asked questions section.
* **Testimonial Slider:** Displays customer testimonials with interactive navigation.
* **Contact Form:** Includes client-side form validation.
* **Clean UI:** Organized layout with reusable CSS styling and interactive elements.

### How to Run the Frontend

**Option 1: Open directly**

1. Open the `osumare-frontend-landing-page` folder.
2. Double-click `index.html`.
3. The landing page will open in your browser.

**Option 2: Run using a local server**

Open the terminal inside the frontend folder and execute:

```bash
cd osumare-frontend-landing-page
npx serve .

```

Open the local URL displayed in the terminal.

---

# 2. Backend Assignment: Tasks RESTful API

### Overview

A RESTful Task Management API developed using Node.js and Express.js. It allows users to create, retrieve, update, and delete tasks using HTTP methods.

The application uses an in-memory data store, so no external database is required.

### Technologies Used

* Node.js
* Express.js
* JavaScript
* REST API
* Postman

### Key Features

* **Create Tasks:** Add new tasks with title and description.
* **Get All Tasks:** Retrieve all available tasks.
* **Get Task by ID:** Retrieve an individual task using its ID.
* **Update Tasks:** Modify existing task details.
* **Delete Tasks:** Remove tasks from the collection.
* **Input Validation:** Validates required fields such as title and description.
* **Error Handling:** Handles invalid requests and missing resources.
* **Filtering:** Filter tasks by status and priority.
* **Search:** Search tasks using supported search parameters.
* **Sorting:** Sort tasks using supported fields and order.
* **Pagination:** Retrieve tasks page by page.
* **Authentication:** Token-based login using demo credentials.
* **Authorization:** Restricts write operations based on user roles. Admin access is required for deleting tasks.

### API Endpoints

| HTTP Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update an existing task |
| DELETE | `/tasks/:id` | Delete a task |
| POST | `/auth/login` | Login and generate an authentication token |

### How to Run the Backend

**Step 1: Open the backend folder**

```bash
cd osumare-backend-tasks-api

```

**Step 2: Install dependencies**

```bash
npm install

```

**Step 3: Start the server**

```bash
npm start

```

The server starts at:

```text
http://localhost:3000

```

---

## Demo Login Credentials

The following credentials are provided for testing the authentication functionality.

| Role | Username | Password | Permissions |
| --- | --- | --- | --- |
| Admin | admin | admin123 | Create, update and delete tasks |
| User | intern | intern123 | Create and update tasks |

**Note:** These are demonstration credentials for local testing only.

---

## Quick API Testing Using cURL

### 1. Get All Tasks

```bash
curl http://localhost:3000/tasks

```

### 2. Login to Get Bearer Token

```bash
curl -X POST http://localhost:3000/auth/login \
-H "Content-Type: application/json" \
-d '{"username":"admin","password":"admin123"}'

```

Copy the token returned in the response.

### 3. Create a New Task

Replace `<YOUR_TOKEN>` with the token received after login.

```bash
curl -X POST http://localhost:3000/tasks \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <YOUR_TOKEN>" \
-d '{"title":"Review assignment","description":"Test all API endpoints","priority":"high"}'

```

### 4. Get a Task by ID

```bash
curl http://localhost:3000/tasks/1

```

### 5. Update a Task

```bash
curl -X PUT http://localhost:3000/tasks/1 \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <YOUR_TOKEN>" \
-d '{"title":"Updated task","description":"Updated task description"}'

```

### 6. Delete a Task

Use an Admin Bearer token.

```bash
curl -X DELETE http://localhost:3000/tasks/1 \
-H "Authorization: Bearer <YOUR_TOKEN>"

```

---

## Additional API Features

The GET `/tasks` endpoint supports query parameters for filtering, searching, sorting, and pagination.

Example:

```text
GET /tasks?status=pending&priority=high&page=1&limit=5

```

Supported query parameters:

| Parameter | Purpose |
| --- | --- |
| status | Filter tasks by status |
| priority | Filter tasks by priority |
| search | Search tasks |
| sortBy | Select sorting field |
| order | Set ascending or descending order |
| page | Select page number |
| limit | Set number of records per page |

---

## API Documentation and Testing

The `osumare-backend-tasks-api` folder includes:

* **API_DOCS.md:** Detailed API documentation with request and response examples.
* **REPORT.md:** Project approach, implementation details, and algorithm explanation.
* **postman_collection.json:** Postman collection for testing API endpoints.

---

## Important Notes

* The backend uses in-memory storage. Task data is reset when the server restarts.
* No external database is required.
* Install backend dependencies using `npm install` before starting the server.
* Authentication credentials are intended only for demonstration and local testing.

---

## GitHub Repository

**Project Repository:**

https://github.com/rathodabhishek123/Osumare-FullStack-Assignment

---

## Author

**Abhishek Rathod**

Full Stack Developer Intern Assignment

**Osumare Marketing Solutions Pvt. Ltd.**

```

```

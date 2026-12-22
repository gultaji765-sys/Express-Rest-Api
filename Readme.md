# Express Practice REST API 

A RESTful API built with Node.js and Express.js for managing profile records. It supports CRUD operations, input validation, filtering, sorting and pagination.

## Features 

- **CRUD Operations**: Create, retireve, update, and delete profile records. 
- **Input Validation**: Request data and query parameters are validated using Zod. 
- **Filtering**: Filter profiles by name, age and location.
- **Sorting**: Sort prfiles by ID, name, age or location in ascending or descending order.
- **Pagination**: Retrieve records in configurable pages with a maximum limit of 100.
- **Error Handling**: Centralized error handling for invalid requests and unavailable routes. 

## Tech Stack 

- Node.js
- Express.js
- Zod
- Postman 

## Screenshots

<p align="center">
  <img src="Express Rest Api/screenshots/Get-all-Profiles.png" width="400" alt="Get" />
  <img src="Express Rest Api/screenshots/Post-a-Profile.png" width="400" alt="Post" />
  <img src="Express Rest Api/screenshots/Update-a-Profile.png" width="400" alt="Put" />
  <img src="Express Rest Api/screenshots/Invalid-route.png" width="400" alt="validationError" />
  <img src="Express Rest Api/screenshots/Validation-error.png" width="400" alt="routeError" />
</p>

## Project Structure 

```
|-- controller/ 
|       -- profileController.js
|-- data/
|       -- database.js
|-- postman/
|       -- Testing API.postman_collection.json
|-- routes/
|       |-- home.js 
|       |-- profile.js
|-- schemas/ 
|       -- profileSchema.js
|-- screenshots/
|       -- Get-all-Profiles.png
|       -- Invalid-route.png
|       -- Post-a-Profile.png
|       -- Update-a-Profile.png
|       -- Validation-error.png
|-- .gitignore
|-- package-lock.json
|-- package.json
|-- server.js
```

## Installation and Setup

1.) Clone the repository: 
    ```bash
    git clone https://github.com/gultaji765-sys/express-rest-api-practice
    ```

2.) Navigate to the project directory: 
    ```bash
    cd YOUR_PROJECT_DIRECTORY
    ```

3.) Install dependencies: 
    ```bash
    npm install
    ```

4.) Start the server:
    ```bash
    node server.js
    ```

The Server runs at: 
    ```bash
    http://localhost:3000
    ```

## API Endpoints

### Home

| **Method** | **Endpoint** | **Description** |
|---|---|---|
| GET | `/home` | Returns a welcome message |

### Profile Routes

| **Method** | **Endpoint** | **Description** |
|---|---|---|
| GET | `/profile` | Retrieve all profiles |
| GET | `/profile/:id` | Retrieve a profile by ID |
| POST | `/profile` | Create a new profile |
| PUT | `/profile/:id` | Replace an existing profile |
| PATCH | `/profile/:id` | Partially update a profile |
| DELETE | `/profile/:id` | Delete a profile |

## Query Parameters

The GET /profile endpoint supports the following query parameters: 
| **Parameter** | **Description** | **Example** |
|---|---|---|
| name | Filter by profile name | ?name=john |
| age | Filter by exact age | ?age=23 |
| location | Filter by location | ?location=new york |
| sort | Sort Field: id, name, age, location | ?sort=age |
| order | Sorting order: asc or desc | ?order=desc |
| page | Page number | ?page=2 |
| limit | Number of records per page (max 100) | ?limit=5 |

Example: 
`GET /profile?location=washington&sort=age&order=desc&page=1&limit=5`

## Request Body Examples 

**Create a Profile - POST**
`{
    "name": "John",
    "age": 24,
    "location": "Washington"
}`

**Replace a Profile - PUT**
`{
    "name": "Alex",
    "age": 44,
    "location": "Chicago"
}`

**Partially Update a Profile - PATCH**
`{
    "location": "Moscow"
}`

## Validation Rules 

Request data is validated using Zod.

- Name must contain at least 2 characters.
- Age must be an integer between 10 and 120.
- Location must contain between 1 and 40 characters.
- Profile IDs must be valid positive integers.
- Sorting fields and sorting order are restricted to supported values.
- Pagination values must be valid postive integers, with a maximum limit of 100.

## Error Handling 

The API returns appropriate HTTP status codes: 

| **Status Code** | **Description** |
|---|---|
| `200` | Request successful |
| `201` | Resource created |
| `204` | Resource deleted successfully |
| `400` | Invalid request of validation failure | 
| `404` | Requested resource or route not found | 
| `500` | Internal server error | 

## Testing with Postman 

A Postman collection is included in the `postman/` directory.
To test the API: 

1.) Open Postman.
2.) Select Import.
3.) Choose the included collection JSON file.
4.) Start the local Express server.
5.) Execute the requests from the imported collection.

## Note

This project currently uses an in-memory data source for storing profile records. Data is reset when the server restarts. Database integration can be added in a future iteration. 


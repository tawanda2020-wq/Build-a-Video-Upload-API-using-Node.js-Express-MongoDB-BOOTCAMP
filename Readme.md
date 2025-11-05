# Video Upload API
A RESTful API built with Node.js, Express, and MongoDB for managing video records.

## Features
- Add new video records
- Retrieve all videos
- Get a specific video by ID
- Update video details
- Delete videos
- Input validation
- Proper error handling

## 🛠️ Technologies Used
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling

## Installation
### Prerequisites
- Node.js (v14 or higher)
- MongoDB installed and running locally

### Steps
1. **download the project**
2. **Install dependencies**
   npm install
3. **Make sure MongoDB is running**
4. **Start the server**
   node server.js
5. **Server will start on** `http://localhost:3000`

## Package.json Scripts
Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

## 🔌 API Endpoints
### 1. Add a New Video
**Endpoint:** `POST /api/videos`
**Request Body:**
```json
{
  "title": "JavaScript Basics",
  "videoUrl": "https://example.com/video.mp4",
  "content": "An introduction to JavaScript programming"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Video added successfully!",
  "data": {
    "_id": "6508f912c8e4c4a1e17b49b2",
    "title": "JavaScript Basics",
    "videoUrl": "https://example.com/video.mp4",
    "content": "An introduction to JavaScript programming",
    "createdAt": "2025-10-28T14:00:00Z"
  }
}
```
**Error Response (400):**
```json
{
  "success": false,
  "message": "Title and videoUrl are required fields"
}
```

### 2. Get All Videos
**Endpoint:** `GET /api/videos`
**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "6508f912c8e4c4a1e17b49b2",
      "title": "JavaScript Basics",
      "videoUrl": "https://example.com/video.mp4",
      "content": "An introduction to JavaScript programming",
      "createdAt": "2025-10-28T14:00:00Z"
    },
    {
      "_id": "6508f912c8e4c4a1e17b49b3",
      "title": "Node.js Tutorial",
      "videoUrl": "https://example.com/nodejs.mp4",
      "content": "Learn Node.js from scratch",
      "createdAt": "2025-10-29T10:30:00Z"
    }
  ]
}
```

### 3. Get a Single Video
**Endpoint:** `GET /api/videos/:id`
**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "6508f912c8e4c4a1e17b49b2",
    "title": "JavaScript Basics",
    "videoUrl": "https://example.com/video.mp4",
    "content": "An introduction to JavaScript programming",
    "createdAt": "2025-10-28T14:00:00Z"
  }
}
```
**Error Response (404):**
```json
{
  "success": false,
  "message": "Video not found"
}
```

### 4. Update a Video
**Endpoint:** `PUT /api/videos/:id`
**Request Body:**
```json
{
  "title": "JavaScript Advanced",
  "content": "Advanced JavaScript concepts"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Video updated successfully!",
  "data": {
    "_id": "6508f912c8e4c4a1e17b49b2",
    "title": "JavaScript Advanced",
    "videoUrl": "https://example.com/video.mp4",
    "content": "Advanced JavaScript concepts",
    "createdAt": "2025-10-28T14:00:00Z"
  }
}
```

### 5. Delete a Video
**Endpoint:** `DELETE /api/videos/:id`
**Success Response (200):**
```json
{
  "success": true,
  "message": "Video deleted successfully!",
  "data": {
    "_id": "6508f912c8e4c4a1e17b49b2",
    "title": "JavaScript Basics",
    "videoUrl": "https://example.com/video.mp4",
    "content": "An introduction to JavaScript programming",
    "createdAt": "2025-10-28T14:00:00Z"
  }
}
```

## Testing with Postman
1. Open Postman
2. Create a new request
3. Set the method (GET, POST, PUT, DELETE)
4. Enter the URL: `http://localhost:3000/api/videos`
5. For POST/PUT requests:
   - Go to "Body" tab
   - Select "raw" and "JSON"
   - Enter your JSON data
6. Click "Send"

## Database Schema
```javascript
{
  title: String (required),
  videoUrl: String (required),
  content: String (optional),
  createdAt: Date (auto-generated)
}
```

## Project Structure
```
project-folder/
│
├── server.js          # Main application file
├── package.json       # Project dependencies
├── package-lock.json  # Dependency lock file
└── README.md          # Project documentation
```

## Future Enhancements
- Add authentication and authorization
- Implement pagination for GET all videos
- Add search and filter functionality
- Upload actual video files
- Add video thumbnail support
- Implement rate limiting


# Driver Drowsiness Detection System

A real-time Driver Drowsiness Detection System built with Node.js, Express, Socket.io, and `face-api.js`.

This project uses your webcam to detect your face and eyes in real-time within the browser. If your eyes remain closed for too long (low Eye Aspect Ratio) or you tilt your head too far for an extended period, it will trigger an alert sound and log the incident to the backend.

## Features

- **Real-Time Webcam Detection**: Uses `face-api.js` (TensorFlow.js underneath) directly in the browser.
- **Drowsiness Alerts**: Plays an audio warning and visually flashes the screen when drowsiness is detected.
- **Live Dashboard**: A dedicated dashboard screen to view total alerts and histories.
- **WebSocket Integration**: Dashboard updates instantly without refreshing.
- **Local JSON Database**: Easy to run; logs are persisted simply to a local JSON file.

---

## Folder Structure

```
driver-drowsiness/
├── controllers/
│   └── logController.js     # Logic to save logs and broadcast events
├── models/
│   ├── db.json              # The JSON data file to store alert history
│   └── Log.js               # Model to read/write to the JSON file
├── public/
│   ├── css/
│   │   └── style.css        # Dashboard and camera view styling
│   └── js/
│       ├── app.js           # face-api.js logic, EAR calculation, webcam feed
│       └── dashboard.js     # Socket.io connection for realtime alerts
├── routes/
│   └── apiRoutes.js         # Express routes for REST endpoints
├── views/
│   ├── dashboard.html       # Statistics page
│   └── index.html           # Main camera view
├── server.js                # Core Express setup
├── package.json
└── README.md
```

---

## Step-by-Step Instructions to Run

### 1. Prerequisites
Ensure you have **Node.js** installed on your machine. You can download it from [nodejs.org](https://nodejs.org/).

### 2. Install Dependencies
Open your terminal or command prompt, navigate to the `Driver drowsiness` directory, and run:
`npm install`

This will install the internal dependencies: `express`, `socket.io`, and `cors`.
*Note: We load the machine learning weights (face-api.js) via a secure CDN, so no Python setup or complex library installation is needed!*

### 3. Start the Application
Run the following command to start the server:
`node server.js`
You should see output in your terminal indicating: `Server listening on port 3000`.

### 4. Open the Web App
1. Open your web browser (Chrome or Edge recommended).
2. Go to **[http://localhost:3000](http://localhost:3000)**.
3. Your browser will ask for **Camera Permissions**. Click **Allow**.
4. The models will take a few seconds to load. Once loaded, you will see a mesh over your face tracing your eyes, nose, and mouth.
5. In the top right corner, you can click **View Dashboard** to monitor the detection history.

### 5. Testing the System
- **Close your eyes** or look severely downward for roughly 2 seconds.
- An alert banner will appear, a warning sound will loop, and a new record will be sent to the backend.
- Open a second tab at `http://localhost:3000/dashboard` and watch the alerts stream in real-time as you trigger them in the camera tab!

# Accountability Template Generator

This project is a web application that helps you generate accountability documents for associates. It uses n8n for automation, Google Gemini to write the content, and your company's policy documents to ensure accuracy and consistency.

## Project Structure

The project is divided into two main parts:

-   `frontend/`: Contains the user interface of the web application.
    -   `index.html`: The main HTML file with the form for user input.
    -   `style.css`: The stylesheet for the application.
    -   `script.js`: The JavaScript file that handles form submission and communication with the backend.
-   `backend/`: Contains the backend server that orchestrates the application.
    -   `server.js`: The Node.js server that serves the frontend and communicates with the n8n workflow.
    -   `package.json`: The file that manages the backend dependencies.
-   `n8n_workflow.json`: A file containing the n8n workflow that you can import into your n8n instance.

## Setup and Installation

### 1. Backend Setup

First, you need to install the dependencies for the backend server.

```bash
# From the root of the project, run:
npm install --prefix backend
```

### 2. n8n Workflow Setup

This project uses n8n to automate the generation of the accountability document. You will need to have your own instance of n8n running.

1.  **Import the Workflow**: In your n8n instance, go to the "Workflows" section and click on "Import from File". Select the `n8n_workflow.json` file provided in this project.

2.  **Configure the Workflow**:
    *   Open the "Call Gemini" node in the imported workflow.
    *   Replace `YOUR_PROJECT_ID` with your Google Cloud project ID.
    *   Replace `YOUR_GEMINI_API_KEY` with your Google Gemini API key. It is highly recommended to use n8n's built-in credential management to store your API key securely.

3.  **Get the Webhook URL**:
    *   After importing and activating the workflow, n8n will provide you with a new webhook URL. Copy this URL.

### 3. Backend Configuration

Now you need to connect the backend to your n8n workflow.

1.  Open the `backend/server.js` file.
2.  Find the following line:
    ```javascript
    const N8N_WEBHOOK_URL = 'YOUR_N8N_WEBHOOK_URL';
    ```
3.  Replace `YOUR_N8N_WEBHOOK_URL` with the webhook URL you copied from n8n.

## Running the Application

Once you have completed the setup, you can run the application.

```bash
# From the root of the project, run:
cd /app/backend && node server.js
```

This will start the backend server. You can then open your web browser and navigate to `http://localhost:3000` to use the application.

## How it Works

1.  You fill out the form on the web page with the associate's name, the reason for accountability, and the URL of the relevant policy document.
2.  The frontend sends this information to the backend server.
3.  The backend server triggers the n8n workflow by sending a POST request to the webhook URL.
4.  The n8n workflow:
    a.  Receives the data from the backend.
    b.  Fetches the content of the policy document from the provided URL.
    c.  Calls the Google Gemini API with a prompt that includes the associate's details and the policy document.
    d.  Receives the generated accountability text from Gemini.
    e.  Sends the generated text back to the backend as a response to the webhook.
5.  The backend receives the response from n8n and sends it back to the frontend.
6.  The frontend displays the generated accountability document on the page.

# 🛡️ TrustGuard — AI-Powered Digital Fraud Detection & Prevention Platform

<p align="center">

**Stay Alert. Stay Protected.**

An intelligent digital safety companion designed to help individuals identify potential online scams, phishing attempts and fraudulent digital communications using Artificial Intelligence.

</p>

---

## 📌 About the Project

TrustGuard is an AI-powered digital fraud detection and prevention platform that aims to make online interactions safer by helping users identify suspicious digital content before they become victims of fraud.

With the rapid growth of digital payments, online banking, e-commerce, social media and instant messaging, cybercriminals are continuously developing new methods to deceive individuals. Fraudulent SMS messages, fake customer support calls, phishing websites, impersonation attempts and malicious documents have become common ways of targeting unsuspecting users.

Many people struggle to distinguish between legitimate communications and sophisticated scams, especially when fraudulent messages imitate trusted banks, government organisations, delivery services and other well-known institutions.

TrustGuard addresses this challenge by providing a unified platform where users can submit potentially suspicious content for intelligent analysis.

The platform integrates Google's Gemini AI with a React-based interface and a Python-powered backend to analyse suspicious messages and generate understandable risk assessments, warning indicators and recommended safety actions.

Rather than simply identifying suspicious content, TrustGuard aims to help users understand **why something may be dangerous and what they should do next.**

---

## 🎯 Problem Statement

Digital fraud has become increasingly sophisticated. Traditional awareness methods often fail to protect users because:

- Fraudulent messages frequently imitate legitimate organisations.
- Phishing attempts use urgency, fear and misleading instructions to manipulate users.
- Fake KYC verification and banking alerts can trick users into sharing confidential information.
- Suspicious website links may resemble genuine websites.
- Users often lack the technical knowledge required to identify common fraud indicators.
- Existing detection solutions may focus on individual types of threats rather than providing a unified digital safety experience.

There is a need for an accessible platform that helps users examine suspicious digital communications, understand potential risks and make informed decisions before interacting with potentially harmful content.

## 💡 Our Solution

TrustGuard aims to provide a centralised AI-powered security interface through which users can submit suspicious digital content for analysis.

The platform is designed around four major detection modules:

1. **Message Detection:** Analyse suspicious SMS messages, emails and instant messages.
2. **URL Detection:** Examine website links for potential phishing and suspicious indicators.
3. **File Detection:** Analyse uploaded documents and images for potentially fraudulent content.
4. **Voice Detection:** Examine voice recordings and suspicious call conversations for possible scam indicators.

Each module is intended to provide users with meaningful information instead of simply returning a generic safe or unsafe result.

The currently implemented message detection module uses Gemini AI to classify suspicious messages and generate risk assessments.

---

## ✨ Key Features

### 1. AI-Powered Message Scam Detection

The message detection module is the currently implemented core feature of TrustGuard.

Users can paste suspicious content from SMS messages, WhatsApp conversations, emails or other digital communication platforms.

The submitted message is sent to the Python backend, where Google's Gemini AI analyses it for potential fraud indicators.

The analysis considers:

- Phishing attempts.
- Fake bank and KYC verification alerts.
- OTP and password theft attempts.
- Impersonation of trusted organisations.
- Fraudulent payment requests.
- Suspicious links and misleading instructions.
- Urgent or threatening language.
- Attempts to obtain confidential financial information.

**Analysis Output:**

The system generates a structured response containing:

- **Risk Level:** Safe, Suspicious or High Risk.
- **Risk Score:** A numerical score ranging from 0 to 100.
- **AI Summary:** A brief explanation of the detected behaviour.
- **Warning Signs:** Indicators that may suggest a fraudulent attempt.
- **Recommended Actions:** Practical steps users can take to protect themselves.

### 2. URL and Website Detection

*Planned module — under development.*

This module is designed to help users examine suspicious website URLs before interacting with them.

The proposed analysis will focus on:

- Suspicious domain patterns.
- Misleading or impersonated website names.
- Unusual URL structures.
- Potential phishing indicators.
- Suspicious redirects and link characteristics.

### 3. File and Document Detection

*Planned module — under development.*

This module aims to allow users to upload suspicious documents and images for examination.

Potential use cases include:

- Fake payment receipts.
- Fraudulent invoices.
- Suspicious PDF documents.
- Misleading screenshots.
- Potentially fraudulent verification documents.

### 4. Voice and Call Scam Detection

*Planned module — under development.*

This module aims to analyse uploaded voice recordings and identify potential indicators of scam-related conversations.

Potential analysis areas include:

- Requests for OTPs and banking credentials.
- Impersonation of bank representatives or officials.
- Suspicious payment instructions.
- Threatening or manipulative language.
- Urgent requests for financial transactions.

### 5. Centralised Detection Centre

TrustGuard provides a dedicated Detection Centre through which users can access the available analysis modules.

The dashboard includes:

- A dedicated detection interface.
- Multiple analysis categories.
- Message input and file upload areas.
- AI analysis status indicators.
- Structured risk assessment results.
- Security-focused interface design.

---

## ⚙️ How TrustGuard Works

The current message detection workflow follows these steps:

**Step 1 — User Input**

The user pastes a suspicious message into the TrustGuard Detection Centre.

**Step 2 — Frontend Request**

The React frontend validates the input and sends it to the backend using an HTTP POST request.

**Step 3 — Backend Processing**

The FastAPI backend receives the submitted message through the `/analyze-message` endpoint.

**Step 4 — AI Analysis**

The backend forwards the message to Google's Gemini AI using the Google GenAI Python SDK.

The AI examines the message for potential fraud indicators and generates a structured JSON response.

**Step 5 — Risk Assessment**

The backend processes the response and returns the risk level, risk score, summary, warning signs and recommended actions.

**Step 6 — Results Display**

The React frontend displays the analysis results within the Detection Centre, allowing users to understand the potential risks and take appropriate precautions.

---

## 🏗️ System Architecture

TrustGuard follows a frontend-backend architecture in which the user interface, API layer and AI analysis service perform separate responsibilities.

### Architecture Overview

```text
             USER
               |
               v
      TRUSTGUARD FRONTEND
          React + Vite
               |
               | HTTP POST Request
               v
        FASTAPI BACKEND
               |
               v
        AI SERVICE LAYER
               |
               | Google GenAI SDK
               v
          GEMINI AI
               |
               | Structured JSON Response
               v
        FASTAPI BACKEND
               |
               v
      TRUSTGUARD FRONTEND
               |
               v
       RISK ASSESSMENT
      + Warning Signs
      + Risk Score
      + Recommendations
```

### Technology Responsibilities

| Component | Responsibility |
|---|---|
| React | User interface and application components |
| Vite | Frontend development and build tooling |
| JavaScript | Frontend application logic |
| CSS | Layout, styling and responsive interface |
| FastAPI | Backend API and request handling |
| Python | Backend processing and application logic |
| Gemini AI | AI-powered message analysis |
| Google GenAI SDK | Communication with Gemini |
| Pydantic | Request data validation |
| Uvicorn | Python ASGI server |
| Vercel | Frontend deployment |
| Render | Backend deployment |

---

## 🧰 Technology Stack

### Frontend

- **React.js:** Component-based frontend development.
- **Vite:** Fast development server and production build system.
- **JavaScript:** Application logic and API communication.
- **CSS3:** Styling and dashboard design.
- **Lucide React:** Icons and interface elements.

### Backend

- **Python:** Core backend programming language.
- **FastAPI:** REST API development.
- **Uvicorn:** ASGI server.
- **Pydantic:** Request validation and structured data handling.
- **Python-dotenv:** Environment variable management.

### Artificial Intelligence

- **Google Gemini AI:** Analyses submitted messages and generates risk assessments.
- **Google GenAI Python SDK:** Connects the backend with the Gemini API.

### Deployment and Version Control

- **Git:** Version control.
- **GitHub:** Source code hosting and project collaboration.
- **GitHub Desktop:** Graphical Git workflow.
- **Vercel:** Frontend hosting.
- **Render:** Backend hosting.

---

## 📂 Project Structure

```text
TrustGuard-AI/
│
├── backend/
│   ├── main.py
│   ├── ai_service.py
│   ├── file_service.py
│   ├── url_service.py
│   ├── voice_service.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── Detect.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   │
│   ├── index.html
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

*Note: The service files for URL, file and voice detection are part of the planned backend structure and are not yet fully implemented.*

---

## 🚀 Getting Started

Follow these instructions to run TrustGuard locally.

### Prerequisites

Make sure you have the following installed:

- Python 3.
- Node.js and npm.
- Git.
- A Google Gemini API key.

### 1. Clone the Repository

```bash
git clone https://github.com/Mukund-7840/TrustGuard-AI.git

cd TrustGuard-AI
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows:

```bash
venv\Scripts\activate
```

Install the required packages:

```bash
python -m pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory.

Add the following configuration:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.8-flash
```

Replace `your_gemini_api_key` with your own API key obtained from Google AI Studio.

**Important:** Never upload your actual API key or `.env` file to GitHub.

### 4. Start the Backend Server

Run:

```bash
python -m uvicorn main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

FastAPI interactive documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Configure the Frontend

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will generally be available at:

```text
http://localhost:5173
```

---

## 🔌 API Documentation

TrustGuard currently exposes the following backend endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API welcome message and status |
| GET | `/health` | Backend health check |
| POST | `/analyze-message` | AI-powered message analysis |

### Message Analysis API

**Endpoint:**

```http
POST /analyze-message
```

**Request Body:**

```json
{
  "message": "URGENT! Your bank account will be blocked. Share your OTP immediately to complete KYC verification."
}
```

**Example Response:**

```json
{
  "risk_level": "High Risk",
  "risk_score": 98,
  "summary": "The message exhibits strong characteristics of an urgent phishing scam.",
  "warning_signs": [
    "Requests an OTP",
    "Uses urgent and threatening language",
    "Attempts to create panic"
  ],
  "recommended_actions": [
    "Do not share your OTP or password.",
    "Do not click suspicious links.",
    "Contact your bank through official channels."
  ]
}
```

*The above is an illustrative example. Actual AI responses may vary depending on the submitted message.*

---

## 🎨 UI and Design Philosophy

TrustGuard follows a security-focused visual identity designed to communicate reliability, clarity and confidence.

The interface uses a dark security dashboard aesthetic with carefully selected colours.

### Colour Palette

| Colour | Hex Code | Usage |
|---|---|---|
| Midnight Navy | `#101B2D` | Primary background |
| Steel Blue | `#1E3554` | Secondary surfaces |
| Security Gold | `#D6AA49` | Highlights and emphasis |
| Cloud White | `#F3F5F8` | Text and contrast |

The interface is designed to maintain consistency across the homepage and Detection Centre.

The visual approach focuses on:

- Clear information hierarchy.
- Readable risk assessments.
- Accessible navigation.
- Consistent colour usage.
- A structured dashboard experience.

---

## 🔐 Security and Responsible Use

TrustGuard is intended to assist users in identifying potential digital threats. Its AI-generated assessments should be treated as guidance rather than definitive proof of fraud or legitimacy.

Important considerations:

- Never share OTPs, passwords, banking credentials or confidential information.
- Do not interact with suspicious links simply to verify them.
- Verify financial requests through official communication channels.
- Keep API keys and credentials in environment variables.
- Never commit `.env` files or secret credentials to version control.
- AI analysis may produce incorrect or incomplete assessments.

TrustGuard does not guarantee the detection of every fraudulent message or digital threat.

---

## 🌍 Live Deployment

**Frontend:** Add your deployed Vercel URL here.

**Backend API:**

https://trustguard-api-j3nk.onrender.com

**API Documentation:**

https://trustguard-api-j3nk.onrender.com/docs

*Note: The free Render backend may take additional time to respond after periods of inactivity.*

---

## 🛣️ Future Scope and Roadmap

TrustGuard is designed with an extensible architecture that can support additional detection capabilities.

Planned improvements include:

### 1. Advanced URL Analysis

- Domain reputation analysis.
- Phishing website identification.
- Suspicious redirect detection.
- Domain impersonation indicators.

### 2. Document and Image Intelligence

- OCR-based text extraction.
- Suspicious payment receipt analysis.
- Fake invoice detection.
- Analysis of potentially fraudulent screenshots.

### 3. AI-Powered Voice Analysis

- Speech-to-text transcription.
- Scam-related conversation analysis.
- Detection of suspicious financial requests.
- Identification of impersonation indicators.

### 4. User Security Dashboard

- Scan history.
- Previous risk assessments.
- Security recommendations.
- Personalised safety insights.

### 5. Digital Safety Awareness

- Educational resources about common online scams.
- Fraud prevention guidelines.
- Practical cyber safety recommendations.
- Awareness content for first-time digital users.

---

## 🎯 Project Vision

The long-term vision of TrustGuard is to create an accessible digital safety companion that helps individuals make safer decisions across different online communication channels.

By combining artificial intelligence, intuitive design and practical security guidance, TrustGuard aims to make digital fraud awareness more approachable for everyday users.

The goal is not just to identify suspicious content, but to help people recognise potential threats, understand their implications and act responsibly.

---

## 👨‍💻 Developer

**Mukund Keshwani**

Developer of TrustGuard — AI-Powered Digital Fraud Detection and Prevention Platform.

GitHub: https://github.com/Mukund-7840

---

## 📄 License

This project is developed for educational, learning and demonstration purposes.

---

<p align="center">

### 🛡️ TrustGuard

**Stay Alert. Stay Protected.**

*Making digital interactions safer, one scan at a time.*

</p>

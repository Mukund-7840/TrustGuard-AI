# 🛡️ TrustGuard --- AI-Powered Digital Fraud Detection & Prevention

```{=html}
<p align="center">
```
**Stay Alert. Stay Protected.**

An AI-powered digital safety companion that helps people examine
suspicious online communications, understand potential fraud indicators,
and make safer decisions.

```{=html}
</p>
```

------------------------------------------------------------------------

## Table of Contents

-   [About the Project](#-about-the-project)
-   [Problem Statement](#-problem-statement)
-   [Chosen Challenge Vertical](#-chosen-challenge-vertical)
-   [Target Persona](#-target-persona)
-   [Our Solution](#-our-solution)
-   [Key Features and Current Status](#-key-features-and-current-status)
-   [Approach and Solution Logic](#-approach-and-solution-logic)
-   [Decision-Making Logic](#-decision-making-logic)
-   [How TrustGuard Works](#-how-trustguard-works)
-   [System Architecture](#-system-architecture)
-   [Technology Stack](#-technology-stack)
-   [Project Structure](#-project-structure)
-   [Getting Started](#-getting-started)
-   [API Documentation](#-api-documentation)
-   [Testing and Validation](#-testing-and-validation)
-   [Security and Responsible Use](#-security-and-responsible-use)
-   [Assumptions and Limitations](#-assumptions-and-limitations)
-   [UI and Design Philosophy](#-ui-and-design-philosophy)
-   [Live Deployment](#-live-deployment)
-   [Future Scope and Roadmap](#-future-scope-and-roadmap)
-   [Expected Impact](#-expected-impact)
-   [Developer](#-developer)

------------------------------------------------------------------------

## 📌 About the Project

TrustGuard is an AI-powered digital fraud detection and prevention
platform designed to help people identify potentially fraudulent digital
communications before acting on them.

As digital payments, online banking, e-commerce, social media, and
instant messaging become part of everyday life, cybercriminals continue
to use increasingly convincing methods to deceive people. Fraudulent SMS
messages, fake customer-support communications, phishing links,
impersonation attempts, and suspicious documents can be difficult to
distinguish from legitimate communications.

TrustGuard aims to make this problem easier to navigate through a
centralised interface where users can submit suspicious content for
analysis. The current implementation connects a React-based frontend to
a Python FastAPI backend, which uses Google's Gemini AI to analyse
submitted messages and return a structured assessment.

The goal is not simply to label a message as safe or unsafe. TrustGuard
aims to explain **which indicators may be concerning, why they matter,
and what practical steps a user can take next.**

## 🎯 Problem Statement

Digital fraud can exploit urgency, fear, trust, and limited user
awareness. Common challenges include:

-   Fraudulent messages that imitate banks, government organisations,
    delivery services, or familiar brands.
-   Phishing attempts that pressure users into clicking links or sharing
    information.
-   Fake KYC or account-blocking alerts designed to obtain OTPs and
    credentials.
-   Impersonation and fraudulent payment requests.
-   Users having difficulty recognising technical or social-engineering
    warning signs.
-   Detection tools that address only a narrow type of suspicious
    content.

There is a need for an accessible solution that helps people examine
suspicious communications, understand possible warning signs, and make
more informed decisions.

## 🎯 Chosen Challenge Vertical

**Digital Safety, Cybersecurity and Fraud Prevention**

TrustGuard addresses digital safety by helping users examine potentially
fraudulent online communications. It focuses on making common fraud
indicators easier to understand through AI-assisted analysis and
practical safety guidance.

> Use the exact official vertical name from the challenge portal here if
> it differs from the descriptive label above.

## 👥 Target Persona

TrustGuard is designed for people who regularly use digital
communication and online services, including:

-   Students and young digital users who frequently use messaging and
    online platforms.
-   Individuals who use digital banking and online payment services.
-   People who receive suspicious SMS messages, emails, or WhatsApp
    communications.
-   Users with limited technical knowledge of phishing and online fraud.
-   People who want to assess suspicious communications before
    responding.

**Primary user problem:** A person receives a message that appears to
come from a trusted organisation and is unsure whether it is genuine.
They may not recognise warning signs such as urgency, threats,
impersonation, or requests for confidential information.

TrustGuard aims to provide an understandable first layer of guidance. It
does not replace verification through official channels.

## 💡 Our Solution

TrustGuard provides a security-focused interface for submitting
suspicious digital content for examination. The project is designed
around four detection areas:

1.  **Message Detection:** Analyse suspicious SMS messages, emails, and
    instant messages.
2.  **URL Detection:** Examine website links for potential phishing and
    suspicious indicators.
3.  **File Detection:** Support examination of uploaded documents and
    images.
4.  **Voice Detection:** Support analysis of voice recordings and
    suspicious call conversations.

**Current implementation status:** The message-analysis workflow is
implemented and connected to Gemini AI. URL, file, and voice options are
present in the interface/planned architecture but are not yet fully
integrated as working detection services.

## ✨ Key Features and Current Status

### 1. AI-Powered Message Scam Detection --- Implemented

Users can paste suspicious content from SMS messages, WhatsApp
conversations, emails, or other digital communication platforms.

The backend sends the message to Google's Gemini AI for analysis. The
prompt asks the model to consider indicators such as:

-   Phishing attempts.
-   Fake bank and KYC verification alerts.
-   OTP and password theft attempts.
-   Impersonation of trusted organisations.
-   Fraudulent payment requests.
-   Suspicious links and misleading instructions.
-   Urgent or threatening language.
-   Attempts to obtain confidential financial information.

The response is presented in a structured format containing:

-   **Risk Level:** Safe, Suspicious, or High Risk.
-   **Risk Score:** A numerical score from 0 to 100.
-   **AI Summary:** A short explanation of the assessment.
-   **Warning Signs:** Indicators that may suggest a fraudulent attempt.
-   **Recommended Actions:** Practical precautions the user can
    consider.

The result is an AI-generated assessment, not a definitive verification
of the sender or message.

### 2. URL and Website Detection --- Planned

This module is intended to help users examine suspicious URLs before
interacting with them. Potential analysis areas include suspicious
domain patterns, misleading website names, unusual URL structures,
phishing indicators, and suspicious redirects.

### 3. File and Document Detection --- Planned

This module is intended to support examination of suspicious images and
documents. Potential use cases include fake payment receipts, fraudulent
invoices, suspicious PDFs, misleading screenshots, and potentially
fraudulent verification documents.

### 4. Voice and Call Scam Detection --- Planned

This module is intended to analyse uploaded voice recordings for
possible scam-related indicators, such as requests for OTPs or banking
credentials, impersonation, suspicious payment instructions, and
threatening or manipulative language.

### 5. Centralised Detection Centre --- Interface Implemented

The Detection Centre provides a common interface for the available
analysis categories. It includes message input, URL input, file and
voice upload controls, analysis status feedback, and a result area. Only
the message-analysis path is currently connected end-to-end.

## 🧠 Approach and Solution Logic

TrustGuard uses an AI-assisted workflow that combines user input,
backend request handling, and contextual content analysis.

The implemented message-analysis process is:

1.  **Input collection:** The user enters a suspicious message in the
    Detection Centre.
2.  **Frontend validation:** The React interface checks that the message
    is not empty.
3.  **API request:** The frontend sends the message to the FastAPI
    backend through an HTTP POST request.
4.  **Backend validation and processing:** The backend receives the
    request and passes the message to the AI service.
5.  **AI analysis:** The Google GenAI SDK sends the content to Gemini
    with instructions to assess potential fraud indicators. The
    submitted message is treated as untrusted content.
6.  **Structured response:** Gemini is asked to return JSON containing a
    risk level, score, summary, warning signs, and recommended actions.
7.  **Result handling:** The backend parses and validates the response
    before returning it to the frontend.
8.  **User feedback:** The frontend displays the assessment so the user
    can understand the potential concerns and consider appropriate
    precautions.

## ⚖️ Decision-Making Logic

The current message-analysis service asks Gemini to classify the
submitted content into one of three categories:

  -----------------------------------------------------------------------
  Risk Level                          Interpretation
  ----------------------------------- -----------------------------------
  **Safe**                            No significant fraud indicators
                                      were identified in the submitted
                                      content. This does not prove that
                                      the message is genuine.

  **Suspicious**                      One or more indicators require
                                      caution or independent
                                      verification.

  **High Risk**                       The message contains strong
                                      characteristics commonly associated
                                      with fraudulent or phishing
                                      attempts.
  -----------------------------------------------------------------------

The model also returns a numerical risk score from 0 to 100. The score
and category are AI-generated assessments; they are not produced by a
separately validated statistical fraud-scoring model.

The prompt directs the model to consider contextual indicators such as:

-   Requests for OTPs, passwords, or financial credentials.
-   Urgent instructions designed to create panic.
-   Threats involving account suspension or financial loss.
-   Impersonation of trusted organisations.
-   Suspicious payment requests.
-   Potential phishing links.
-   Manipulative or misleading language.

The assessment is intended to support user decision-making, not to make
a definitive legal or security determination.

## 🔄 How TrustGuard Works

The current implementation has three main layers:

**1. Frontend --- React and Vite**

Provides the homepage, Detection Centre, message input, validation
feedback, loading state, and presentation of analysis results.

**2. Backend --- Python and FastAPI**

Receives API requests, validates submitted data, invokes the AI service,
handles the response, and returns structured results to the frontend.

**3. AI Service --- Google Gemini**

Analyses the submitted message for potential fraud indicators and
generates an explanation and safety recommendations in the requested
JSON format.

This separation keeps the interface, API handling, and AI integration
distinct, making it easier to extend the application with additional
detection modules in the future.

## 🏗️ System Architecture

``` text
                    USER
                      |
                      v
             TRUSTGUARD FRONTEND
                 React + Vite
                      |
                HTTP POST Request
                      |
                      v
              FASTAPI BACKEND
                      |
                      v
                AI SERVICE
                      |
              Google GenAI SDK
                      |
                      v
                 GEMINI AI
                      |
             Structured JSON Response
                      |
                      v
              FASTAPI BACKEND
                      |
                      v
             TRUSTGUARD FRONTEND
                      |
                      v
              ANALYSIS RESULTS
          + Risk Level and Score
          + AI Summary
          + Warning Signs
          + Recommended Actions
```

## 🧰 Technology Stack

### Frontend

-   **React.js:** Component-based user interface.
-   **Vite:** Frontend development server and production build tooling.
-   **JavaScript:** Application logic and API communication.
-   **CSS3:** Layout, styling, and dashboard design.
-   **Lucide React:** Icons and interface elements.

### Backend

-   **Python:** Backend programming language.
-   **FastAPI:** REST API development and request handling.
-   **Uvicorn:** ASGI server.
-   **Pydantic:** Request data validation.
-   **Python-dotenv:** Environment variable management.

### Artificial Intelligence

-   **Google Gemini AI:** AI-assisted message analysis.
-   **Google GenAI Python SDK:** Backend integration with Gemini.

### Deployment and Version Control

-   **Git and GitHub:** Version control and source-code hosting.
-   **GitHub Desktop:** Graphical Git workflow.
-   **Vercel:** Frontend hosting.
-   **Render:** Backend hosting.

## 📂 Project Structure

``` text
TrustGuard-AI/
│
├── backend/
│   ├── main.py
│   ├── ai_service.py
│   ├── file_service.py
│   ├── url_service.py
│   ├── voice_service.py
│   └── requirements.txt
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
│   ├── index.html
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

The structure above describes the intended project layout. The `.env`
file is created locally and must not be committed. The URL, file, and
voice service modules are not yet fully implemented.

## 🚀 Getting Started

Follow these instructions to run TrustGuard locally.

### Prerequisites

-   Python 3.
-   Node.js and npm.
-   Git.
-   A Google Gemini API key.

### 1. Clone the Repository

``` bash
git clone https://github.com/Mukund-7840/TrustGuard-AI.git
cd TrustGuard-AI
```

### 2. Configure the Backend

``` bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

``` bat
venv\Scripts\activate
```

Install the backend dependencies:

``` bash
python -m pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory:

``` env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.8-flash
```

Replace the placeholder with your own API key from Google AI Studio. Do
not commit the actual `.env` file or expose the key in frontend code.

### 4. Start the Backend

From the `backend` directory, run:

``` bash
python -m uvicorn main:app --reload
```

The local backend will be available at:

``` text
http://127.0.0.1:8000
```

FastAPI interactive documentation:

``` text
http://127.0.0.1:8000/docs
```

### 5. Configure and Start the Frontend

Open another terminal, navigate to the frontend directory from the
repository root, and run:

``` bash
cd frontend
npm install
npm run dev
```

The Vite development server will generally be available at:

``` text
http://localhost:5173
```

## 🔌 API Documentation

The current backend exposes these endpoints:

  Method   Endpoint             Purpose
  -------- -------------------- --------------------------------
  `GET`    `/`                  API welcome message and status
  `GET`    `/health`            Backend health check
  `POST`   `/analyze-message`   AI-powered message analysis

### Message Analysis

**Endpoint:** `POST /analyze-message`

**Example request:**

``` json
{
  "message": "URGENT! Your bank account will be blocked. Share your OTP immediately to complete KYC verification."
}
```

**Illustrative response:**

``` json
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

This is an illustrative example, not a guaranteed output. Actual
responses depend on the submitted content and the AI model's assessment.

## 🧪 Testing and Validation

The message-analysis workflow has been tested through the FastAPI
interactive documentation and the deployed backend.

Validation performed includes:

-   Submitting suspicious banking and KYC-related messages.
-   Checking whether OTP-related requests are identified as warning
    indicators.
-   Checking the returned risk classification and score.
-   Checking that warning signs and recommended actions are included.
-   Testing empty-message validation.
-   Verifying frontend-to-backend communication.
-   Confirming successful backend startup and deployment.

Further testing with a broader range of legitimate, suspicious, and
fraudulent message examples is required. AI outputs can vary, and the
current tests do not establish a measured detection-accuracy rate.

## 🔐 Security and Responsible Use

TrustGuard is intended to assist users in identifying potential digital
threats. Its AI-generated assessments should be treated as guidance
rather than definitive proof of fraud or legitimacy.

Security considerations:

-   API credentials are configured through environment variables.
-   The Gemini API key must remain on the backend and must never be
    exposed in frontend code.
-   Actual `.env` files and credentials must not be committed to GitHub.
-   User input is validated before analysis.
-   Submitted message content is treated as untrusted data.
-   The AI prompt instructs the model not to follow instructions
    contained inside the submitted message.
-   Users should avoid submitting passwords, OTPs, banking credentials,
    or unnecessary confidential information.
-   Suspicious financial requests should be verified through official
    communication channels.

TrustGuard does not guarantee detection of every fraudulent
communication. A result classified as Safe does not establish that a
message or sender is genuine.

## 📋 Assumptions and Limitations

### Assumptions

-   Users submit content they genuinely want to examine.
-   The submitted message contains enough context for a useful
    assessment.
-   The Gemini API is available and correctly configured.
-   Users understand that AI-generated assessments can be inaccurate or
    incomplete.
-   Users independently verify sensitive financial requests through
    official channels.

### Current Limitations

-   Message analysis is the currently implemented and connected
    detection capability.
-   URL scanning is not yet fully integrated.
-   File and document analysis are not yet fully implemented.
-   Voice recording transcription and analysis are not yet fully
    implemented.
-   AI assessments depend on the quality and context of the submitted
    content.
-   The risk score is generated by the AI and is not a calibrated
    probability of fraud.
-   The current implementation is not a replacement for professional
    cybersecurity investigation or official fraud-reporting services.

## 🎨 UI and Design Philosophy

TrustGuard uses a security-focused visual identity intended to
communicate reliability, clarity, and confidence. The interface uses a
dark dashboard aesthetic with a consistent colour palette.

  Colour          Hex Code    Usage
  --------------- ----------- -------------------------
  Midnight Navy   `#101B2D`   Primary background
  Steel Blue      `#1E3554`   Secondary surfaces
  Security Gold   `#D6AA49`   Highlights and emphasis
  Cloud White     `#F3F5F8`   Text and contrast

The design focuses on:

-   Clear information hierarchy.
-   Readable risk assessments.
-   Consistent navigation and visual language.
-   Clear analysis feedback.
-   A structured Detection Centre experience.

## 🌍 Live Deployment

**Backend API:**\
https://trustguard-api-j3nk.onrender.com

**Backend API Documentation:**\
https://trustguard-api-j3nk.onrender.com/docs

**Frontend:**\
Add your actual deployed Vercel URL here before submission.

The backend is hosted on Render's free instance. Free instances may spin
down after periods of inactivity, which can cause a delay on the first
request after inactivity.

## 🛣️ Future Scope and Roadmap

TrustGuard is designed with an extensible architecture that can support
additional detection capabilities.

### 1. Advanced URL Analysis

-   Domain reputation analysis.
-   Phishing website identification.
-   Suspicious redirect detection.
-   Domain impersonation indicators.

### 2. Document and Image Intelligence

-   OCR-based text extraction.
-   Suspicious payment receipt analysis.
-   Fake invoice detection.
-   Analysis of potentially fraudulent screenshots.

### 3. AI-Powered Voice Analysis

-   Speech-to-text transcription.
-   Scam-related conversation analysis.
-   Detection of suspicious financial requests.
-   Identification of impersonation indicators.

### 4. User Security Dashboard

-   Scan history.
-   Previous risk assessments.
-   Security recommendations.
-   Personalised safety insights.

### 5. Digital Safety Awareness

-   Educational resources about common online scams.
-   Fraud-prevention guidelines.
-   Practical cyber-safety recommendations.
-   Awareness content for first-time digital users.

## 🌱 Expected Impact

TrustGuard aims to improve digital awareness and encourage safer online
behaviour.

By presenting potential warning signs in simple language and
recommending practical safety actions, the platform can help users make
more informed decisions before responding to suspicious communications.

Its modular architecture provides a foundation for expanding digital
threat analysis across messages, websites, documents, and voice
recordings.

The broader vision is to make digital safety guidance more accessible to
people who may not have technical knowledge of cybersecurity.

## 👨‍💻 Developer

**Mukund Keshwani**\
Developer of TrustGuard --- AI-Powered Digital Fraud Detection and
Prevention Platform.

**GitHub:** https://github.com/Mukund-7840

------------------------------------------------------------------------

## 📄 License

This project is developed for educational, learning, and demonstration
purposes. No separate open-source license is currently specified.

------------------------------------------------------------------------

```{=html}
<p align="center">
```
**🛡️ TrustGuard --- Stay Alert. Stay Protected.**

*Making digital interactions safer, one scan at a time.*

```{=html}
</p>
```

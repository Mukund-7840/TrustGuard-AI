
import { useState } from "react";

import {
  ShieldCheck,
  LayoutDashboard,
  MessageSquare,
  Globe,
  FileUp,
  AudioLines,
  LockKeyhole,
  UploadCloud,
  ArrowRight,
  Menu,
  X,
  AlertCircle
} from "lucide-react";

function Detect() {
  const [activeTab, setActiveTab] = useState("message");
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [status, setStatus] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const [loading, setLoading] = useState(false);
const [result, setResult] = useState(null); 

  const tabs = [
    { id: "message", label: "Message Scan", icon: MessageSquare },
    { id: "url", label: "URL Scan", icon: Globe },
    { id: "file", label: "File Scan", icon: FileUp },
    { id: "voice", label: "Voice Scan", icon: AudioLines }
  ];

  const currentTab = tabs.find(tab => tab.id === activeTab);
const CurrentIcon = currentTab.icon;

  const changeTab = (id) => {
    setActiveTab(id);
    setStatus("");
    setSelectedFile(null);
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  setStatus("");
  setResult(null);

  if (activeTab !== "message") {
    setStatus("AI message analysis is currently available. Other scanners are coming soon.");
    return;
  }

  if (!message.trim()) {
    setStatus("Please enter a message to analyse.");
    return;
  }

  try {
    setLoading(true);

    const response = await fetch(
      "http://127.0.0.1:8000/analyze-message",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Analysis failed.");
    }

    setResult(data);

  } catch (error) {
    setStatus(error.message || "Unable to connect to server.");
  } finally {
    setLoading(false);
  }
};


  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setSelectedFile(file);
    setStatus("");
  };

  return (
    <div className="detect-layout">

      {/* SIDEBAR */}

      <aside className={`detect-sidebar ${menuOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-heading">
          <ShieldCheck size={27} />
          <span>SECURITY CENTRE</span>

          <button
            className="sidebar-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <button className="sidebar-link active">
          <LayoutDashboard size={19} />
          Dashboard
        </button>

        <p className="sidebar-label">DETECTION TOOLS</p>

        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={`sidebar-link ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => {
                changeTab(tab.id);
                setMenuOpen(false);
              }}
            >
              <Icon size={19} />
              {tab.label}
            </button>
          );
        })}

        <div className="sidebar-security">
          <LockKeyhole size={20} />
          <strong>Your Security Matters</strong>
          <p>Analyse suspicious content before trusting it.</p>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="detect-main">

        <header className="detect-header">
          <button
            className="dashboard-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Menu />
          </button>

          <div>
            <span className="dashboard-breadcrumb">
              TRUSTGUARD / DETECTION
            </span>
            <h2>Detection Centre</h2>
          </div>

          <div className="secure-status">
            <span className="status-dot"></span>
            Security Active
          </div>
        </header>

        {/* WELCOME */}

        <section className="detect-welcome">
          <div>
            <span className="detect-eyebrow">
              AI-POWERED PROTECTION
            </span>

            <h1>Welcome to your Security Centre.</h1>

            <p>
              Identify suspicious messages, links, files and
              voice recordings with intelligent analysis.
            </p>
          </div>

          <ShieldCheck size={85} />
        </section>

        {/* TOOL SELECTOR */}

        <section className="detect-tools">

          <div className="detect-section-heading">
            <div>
              <h2>Choose Analysis Type</h2>
              <p>Select the content you want TrustGuard to examine.</p>
            </div>
          </div>

          <div className="detect-tab-grid">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  className={`detect-tab ${
                    activeTab === tab.id ? "selected" : ""
                  }`}
                  onClick={() => changeTab(tab.id)}
                >
                  <Icon size={24} />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && (
                    <span className="tab-indicator"></span>
                  )}
                </button>
              );
            })}
          </div>

          {/* ANALYSIS FORM */}

          <div className="analysis-panel">

            <div className="analysis-panel-heading">
              <div className="analysis-icon">
                <CurrentIcon size={25} />
              </div>

              <div>
                <h2>{currentTab.label}</h2>
                <p>Submit suspicious content for examination.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              {activeTab === "message" && (
                <div className="input-group">
                  <label htmlFor="message-input">
                    Suspicious Message
                  </label>

                  <textarea
                    id="message-input"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Paste your suspicious SMS, WhatsApp message or email here..."
                    rows={7}
                  />

                  <span className="input-hint">
                    Do not include passwords, OTPs or other sensitive information.
                  </span>
                </div>
              )}

              {activeTab === "url" && (
                <div className="input-group">
                  <label htmlFor="url-input">
                    Website URL
                  </label>

                  <input
                    id="url-input"
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                  />

                  <span className="input-hint">
                    Enter the complete suspicious website address.
                    Do not visit the link to check it.
                  </span>
                </div>
              )}

              {(activeTab === "file" || activeTab === "voice") && (
                <div className="input-group">
                  <label>
                    {activeTab === "file"
                      ? "Upload Image or Document"
                      : "Upload Call Recording"}
                  </label>

                  <label className="upload-area">
                    <UploadCloud size={42} />

                    <strong>
                      {selectedFile
                        ? selectedFile.name
                        : "Click to browse files"}
                    </strong>

                    <span>
                      {activeTab === "file"
                        ? "Supported: JPG, PNG, PDF"
                        : "Supported: MP3, WAV, M4A"}
                    </span>

                    <input
                      type="file"
                      accept={
                        activeTab === "file"
                          ? ".jpg,.jpeg,.png,.pdf"
                          : ".mp3,.wav,.m4a,.ogg"
                      }
                      onChange={handleFileChange}
                      hidden
                    />
                  </label>

                  {selectedFile && (
                    <button
                      type="button"
                      className="remove-file"
                      onClick={() => setSelectedFile(null)}
                    >
                      Remove selected file
                    </button>
                  )}
                </div>
              )}

              {status && (
                <div className="analysis-status">
                  <AlertCircle size={18} />
                  {status}
                </div>
              )}

              
<button
  type="submit"
  className="analyse-button"
  disabled={loading}
>
  {loading ? "Analysing..." : "Analyse Now"}
  {!loading && <ArrowRight size={19} />}
</button>


            </form>


{result && (
  <div className="ai-result">
    <h2>AI Analysis Result</h2>

    <h3>Risk Level: {result.risk_level}</h3>

    <h1>{result.risk_score}/100</h1>

    <p>{result.summary}</p>

    <h3>Warning Signs</h3>
    <ul>
      {result.warning_signs.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>

    <h3>Recommended Actions</h3>
    <ul>
      {result.recommended_actions.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </div>
)}


          </div>

          <div className="detect-disclaimer">
            <LockKeyhole size={17} />
            Your submitted content should be handled securely.
            Avoid uploading unnecessary personal or confidential information.
          </div>

        </section>

      </main>
    </div>
  );
}

export default Detect;

import { useState } from "react";

export default function App() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [signed, setSigned] = useState(false);
  const [name, setName] = useState("");
  const [ramsOpened, setRamsOpened] = useState(false);
  const [readConfirmed, setReadConfirmed] = useState(false);

  const jobs = [
    {
      id: "ENV-2401",
      title: "Licensed Asbestos Removal - Pipe Lagging",
      site: "Carlisle Manufacturing Plant",
      documents: {
        rams: "/RAMS.pdf",
        survey: "/Survey.pdf",
      },
    },
    {
      id: "ENV-2402",
      title: "AIB Panel Strip - Service Corridor",
      site: "Dumfries Industrial Estate",
      documents: {
        rams: "/RAMS.pdf",
        survey: "/Survey.pdf",
      },
    },
  ];

  const canSign = name.length >= 3 && ramsOpened && readConfirmed;

  function openDoc(path, isRams = false) {
    window.open(path, "_blank");
    if (isRams) setRamsOpened(true);
  }

  return (
    <div
      style={{
        padding: 20,
        fontFamily: "Arial",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
        color: "#333",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
        <img src="/logo.png" alt="Enviraz logo" style={{ height: 60 }} />
        <h1>Enviraz Site Companion</h1>
      </div>

      <h2 style={{ color: "#2e7d32" }}>Assigned Jobs</h2>

      {jobs.map((job) => (
        <div
          key={job.id}
          style={{
            border: "1px solid #ddd",
            backgroundColor: "#fff",
            padding: 15,
            marginBottom: 10,
            borderRadius: 8,
            cursor: "pointer",
          }}
          onClick={() => {
            setSelectedJob(job);
            setSigned(false);
            setName("");
            setRamsOpened(false);
            setReadConfirmed(false);
          }}
        >
          <strong>{job.id}</strong> - {job.title}
          <br />
          <small>{job.site}</small>
        </div>
      ))}

      {selectedJob && (
        <div
          style={{
            marginTop: 20,
            backgroundColor: "#fff",
            padding: 20,
            borderRadius: 8,
            border: "1px solid #ddd",
          }}
        >
          <h2>{selectedJob.title}</h2>
          <p>
            <strong>Site:</strong> {selectedJob.site}
          </p>

          <h3 style={{ color: "#2e7d32" }}>Documents</h3>

          <button onClick={() => openDoc(selectedJob.documents.rams, true)}>
            Open RAMS
          </button>
          <br /><br />

          <button onClick={() => openDoc(selectedJob.documents.survey)}>
            Open Survey
          </button>

          <h3 style={{ color: "#2e7d32", marginTop: 25 }}>Site Plan</h3>

          <img
            src="/siteplan.png"
            alt="Site plan"
            style={{
              width: "100%",
              maxWidth: "1000px",
              border: "1px solid #ccc",
              borderRadius: 8,
              marginTop: 10,
            }}
          />

          <h3 style={{ color: "#2e7d32", marginTop: 25 }}>RAMS Sign-On</h3>

          {!ramsOpened && (
            <p style={{ color: "red" }}>
              RAMS must be opened before signing.
            </p>
          )}

          {ramsOpened && (
            <label>
              <input
                type="checkbox"
                checked={readConfirmed}
                onChange={(e) => setReadConfirmed(e.target.checked)}
              />{" "}
              I confirm I have read and understood the RAMS.
            </label>
          )}

          {!signed ? (
            <>
              <br />
              <input
                placeholder="Type your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  padding: 10,
                  marginTop: 10,
                  width: "100%",
                  maxWidth: 300,
                  borderRadius: 5,
                  border: "1px solid #ccc",
                }}
              />
              <br /><br />

              <button
                disabled={!canSign}
                onClick={() => setSigned(true)}
                style={{
                  padding: 12,
                  backgroundColor: canSign ? "#2e7d32" : "#999",
                  color: "white",
                  border: "none",
                  borderRadius: 5,
                  cursor: canSign ? "pointer" : "not-allowed",
                }}
              >
                Sign RAMS
              </button>
            </>
          ) : (
            <div
              style={{
                marginTop: 15,
                padding: 15,
                backgroundColor: "#e8f5e9",
                borderRadius: 8,
                border: "1px solid #2e7d32",
              }}
            >
              <p>
                Signed by <strong>{name}</strong>
              </p>
              <p>Time: {new Date().toLocaleString()}</p>
              <p>Confirmation: RAMS opened and worker confirmed read.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
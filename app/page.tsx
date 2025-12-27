import workflow from "../data/shorts-workflow.json";

const workflowJson = JSON.stringify(workflow, null, 2);

const freeTools = [
  {
    name: "Groq LLM (Llama 3 70B)",
    url: "https://console.groq.com/keys",
    description:
      "Ultra-fast text generation for scripting the short. Free API keys with generous rate limits. Used to outline and write each scene.",
    requirement: "Create an account and copy your GROQ_API_KEY."
  },
  {
    name: "Pollinations Image API",
    url: "https://pollinations.ai/guide",
    description:
      "Free diffusion image service with direct image URLs. We warm each scene to guarantee the asset before compositing.",
    requirement: "No key required. Each request can include style, seed, and resolution."
  },
  {
    name: "StreamElements TTS",
    url: "https://streamelements.com/",
    description:
      "Real-time text-to-speech endpoint that serves MP3 directly over HTTPS. Perfect for lightweight narration clips.",
    requirement: "No authentication needed. Choose any supported Polly voice."
  },
  {
    name: "Shotstack Renderer (Stage)",
    url: "https://dashboard.shotstack.io/signup",
    description:
      "Video rendering API that stitches scene images, subtitles, soundtrack, and narration into a vertical MP4.",
    requirement: "Register for a free Stage key and assign SHOTSTACK_API_KEY."
  }
];

const requestKeys = [
  {
    field: "topic",
    type: "string",
    notes: "Main idea for the short. Defaults to a viral science topic if omitted."
  },
  {
    field: "tone",
    type: "string",
    notes: "Controls LLM voice. Examples: `high-energy`, `playful`, `dramatic`."
  },
  {
    field: "visualStyle",
    type: "string",
    notes: "Injected into each Pollinations prompt to enforce a shared aesthetic."
  },
  {
    field: "numScenes",
    type: "number",
    notes: "Min 3 / max 8. Keeps the video under one minute."
  },
  {
    field: "maxDurationSeconds",
    type: "number",
    notes: "Hard cap for timeline length (defaults to 58 seconds)."
  },
  {
    field: "voice",
    type: "string",
    notes: "StreamElements voice id. Try `Joanna`, `Brian`, or `Amy`."
  },
  {
    field: "soundtrack",
    type: "string",
    notes: "Optional background music URL. Defaults to a royalty-free Shotstack track."
  },
  {
    field: "callbackUrl",
    type: "string",
    notes: "Optional webhook to receive async Shotstack status updates."
  }
];

const setupSteps = [
  "Import the workflow JSON into n8n (Workflow → Import).",
  "Set environment variables `GROQ_API_KEY` and `SHOTSTACK_API_KEY` for the n8n worker.",
  "Activate the workflow and copy the production webhook URL.",
  "POST your brief to the webhook. The response contains scenes, warmed assets, and the Shotstack render metadata.",
  "Download the rendered MP4 from `render.url` once the status is `done`."
];

const envVars = [
  {
    key: "GROQ_API_KEY",
    description: "Groq console → create key. Place in n8n `.env` and restart."
  },
  {
    key: "SHOTSTACK_API_KEY",
    description: "Shotstack Stage API key. Add to n8n environment or credentials."
  }
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <span className="pill">Workflow Drop</span>
        <div>
          <h1>End-to-End n8n Workflow for YouTube Shorts</h1>
          <p style={{ color: "#cbd5f5", fontSize: "1.05rem", marginTop: "0.9rem", maxWidth: 780 }}>
            This blueprint writes the script, designs scene prompts, generates Pollinations imagery,
            triggers StreamElements narration, and renders a vertical MP4 through Shotstack — all
            inside one n8n Function node.
          </p>
        </div>
        <div className="hero-actions">
          <a className="primary-btn" href="/api/workflow?download=1">
            Download n8n Workflow JSON
          </a>
          <a className="ghost-btn" href="#workflow-json">
            Inspect Blueprint
          </a>
          <a
            className="ghost-btn"
            href="https://documentation.n8n.io/"
            target="_blank"
            rel="noreferrer"
          >
            n8n Docs
          </a>
        </div>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 className="section-title">Free AI Stack</h2>
        <div className="grid two">
          {freeTools.map((tool) => (
            <article key={tool.name} className="card">
              <div className="badge">free tier</div>
              <h3>
                <a href={tool.url} target="_blank" rel="noreferrer">
                  {tool.name}
                </a>
              </h3>
              <p style={{ color: "#e2e8f0", margin: 0 }}>{tool.description}</p>
              <p style={{ color: "#94a3b8", fontSize: "0.85rem", margin: 0 }}>{tool.requirement}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 className="section-title">How the Workflow Executes</h2>
        <div className="grid two">
          <article className="card">
            <h3>Autonomous Function Node</h3>
            <p style={{ color: "#e2e8f0" }}>
              The orchestrator node calls Groq for scripting, warms Pollinations images, assembles
              scene metadata, and queues a Shotstack render. Each scene returns base64 previews and
              signed media URLs.
            </p>
          </article>
          <article className="card">
            <h3>Shotstack Timeline Output</h3>
            <p style={{ color: "#e2e8f0" }}>
              Three video tracks (images, kinetic titles, narration) plus a soundtrack create a
              polished 9:16 MP4 under one minute. Polling continues until the render reports
              <code>done</code>.
            </p>
          </article>
        </div>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 className="section-title">Deploy Checklist</h2>
        <ul style={{ color: "#e2e8f0", lineHeight: 1.8, paddingLeft: "1.1rem" }}>
          {setupSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 className="section-title">Environment Variables</h2>
        <div className="grid two">
          {envVars.map((env) => (
            <article key={env.key} className="card">
              <h3>{env.key}</h3>
              <p style={{ color: "#94a3b8" }}>{env.description}</p>
              <code>{env.key}=••••••</code>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 className="section-title">Webhook Payload</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Field</th>
              <th>Type</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {requestKeys.map((entry) => (
              <tr key={entry.field}>
                <td>{entry.field}</td>
                <td>{entry.type}</td>
                <td>{entry.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 className="section-title">Trigger Example</h2>
        <div className="codeblock">
          <pre style={{ margin: 0, color: "#e2e8f0" }}>
{`curl -X POST https://<your-n8n-host>/webhook/youtube-shorts/ingest \\
  -H "Content-Type: application/json" \\
  -d '{
    "topic": "5 astronaut hacks for surviving space",
    "tone": "adrenaline-fueled storytelling",
    "visualStyle": "futuristic neon rim lighting, dynamic angles, cinematic depth of field",
    "numScenes": 5,
    "voice": "Joanna"
  }'`}
          </pre>
        </div>
      </section>

      <section id="workflow-json" style={{ marginBottom: "4rem" }}>
        <h2 className="section-title">Workflow Blueprint ({workflow.nodes.length} nodes)</h2>
        <div className="workflow-json">
          <pre style={{ margin: 0, color: "#94a3b8" }}>{workflowJson}</pre>
        </div>
      </section>
    </main>
  );
}

export function CollaborationObject() {
  return (
    <div className="collaboration-object" aria-hidden="true">
      <span className="collaboration-axis collaboration-axis-x" />
      <span className="collaboration-axis collaboration-axis-y" />

      <div className="collaboration-perspective collaboration-perspective-a">
        <span className="collaboration-grain" />
        <small>01 / PERSPEKTIVE</small>
      </div>
      <div className="collaboration-perspective collaboration-perspective-b">
        <span className="collaboration-grid" />
        <small>02 / PERSPEKTIVE</small>
      </div>

      <div className="collaboration-bridge"><i /><i /><i /></div>

      <div className="collaboration-result">
        <div className="collaboration-result-bar"><span>GEMEINSAME RICHTUNG</span><i /><i /><i /></div>
        <div className="collaboration-result-body">
          <span />
          <div><i /><i /><i /></div>
        </div>
      </div>

      <div className="collaboration-state">
        <span className="collaboration-state-start">GETRENNT</span>
        <span className="collaboration-state-finish">AUSGERICHTET</span>
      </div>
    </div>
  );
}

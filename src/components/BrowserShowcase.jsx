function BrowserShowcase() {
  return (
    <div className="mock window-browser" aria-hidden="true">
      <div className="win-bar">
        <span className="win-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="win-url">novastudio.co</span>
        <span className="win-live" />
      </div>

      <div className="browser-body">
        <div className="browser-nav">
          <span className="browser-brand">
            nova<i>®</i>
          </span>
          <span className="browser-links">
            <i>Work</i>
            <i>Studio</i>
            <i>Contact</i>
          </span>
        </div>

        <p className="browser-kicker">Independent design practice</p>
        <h4 className="browser-title">
          Ideas shaped
          <br />
          into products.
        </h4>

        <div className="browser-tiles">
          <span className="tile tile-electric" />
          <span className="tile tile-deep" />
          <span className="tile tile-cyan" />
        </div>

        <div className="browser-foot">
          <span>Selected work · 2026</span>
          <span className="browser-arrow">↗</span>
        </div>
      </div>
    </div>
  )
}

export default BrowserShowcase

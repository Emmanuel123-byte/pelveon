function BrowserShowcase() {
  return (
    <div className="mock window-browser" aria-hidden="true">
      <div className="win-bar">
        <span className="win-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="win-url">pelveon.com</span>
        <span className="win-live" />
      </div>

      <div className="browser-body">
        <div className="browser-nav">
          <span className="browser-brand">
            pelveon<i>®</i>
          </span>
          <span className="browser-links">
            <i>Work</i>
            <i>Services</i>
            <i>Contact</i>
          </span>
        </div>

        <p className="browser-kicker">Design &amp; engineering studio</p>
        <h4 className="browser-title">
          Websites built
          <br />
          to move.
        </h4>

        <div className="browser-tiles">
          <div className="tile tile-electric tile-big">
            <span className="tile-type tile-type--first">Ideas</span>
          </div>
          <div className="tile tile-deep tile-big">
            <span className="tile-type tile-type--second">
              into
              <br />
              products
            </span>
          </div>
          <span className="tile tile-cyan" aria-hidden="true" />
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

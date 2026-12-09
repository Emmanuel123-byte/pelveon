import Icon from './Icon'

function MobileShowcase() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-shell">
        <div className="phone-status">
          <span>9:41</span>
          <span className="phone-island" />
          <span className="phone-signal">
            <i />
            <i />
            <i />
          </span>
        </div>

        <div className="app">
          <div className="app-head">
            <div>
              <span className="app-kicker">Aperture</span>
              <strong>Discover</strong>
            </div>
            <span className="app-avatar" />
          </div>

          <div className="app-feature">
            <span className="feature-shine" />
            <div className="feature-copy">
              <span>Featured</span>
              <strong>Golden hour</strong>
              <em>Light studies · 24 shots</em>
            </div>
          </div>

          <div className="app-chips">
            <span className="active">All</span>
            <span>Portrait</span>
            <span>Nature</span>
          </div>

          <div className="app-grid">
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="app-tabbar">
            <Icon name="home" size={11} className="active" />
            <Icon name="search" size={11} />
            <Icon name="plus" size={11} />
            <Icon name="user" size={11} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileShowcase

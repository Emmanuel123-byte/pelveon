const columns = [
  {
    title: 'In progress',
    count: 3,
    cards: [
      {
        tag: 'Product',
        title: 'Design system v2',
        tone: 'sky',
        initials: 'AK',
      },
      { tag: 'Web', title: 'Marketing site', tone: 'cyan', initials: 'JM' },
    ],
  },
  {
    title: 'Shipped',
    count: 8,
    cards: [
      {
        tag: 'Mobile',
        title: 'Onboarding flow',
        tone: 'indigo',
        initials: 'RS',
      },
      { tag: 'Platform', title: 'API gateway', tone: 'cyan', initials: 'TL' },
    ],
  },
]

function SaasShowcase() {
  return (
    <div className="mock window-saas" aria-hidden="true">
      <div className="saas-top">
        <span className="saas-brand">
          <i />
          flow
        </span>
        <span className="saas-tabs">
          <i className="active">Board</i>
          <i>Timeline</i>
        </span>
        <span className="saas-people">
          <b />
          <b />
          <b />
        </span>
      </div>

      <div className="saas-board">
        {columns.map((column) => (
          <div className="saas-col" key={column.title}>
            <div className="saas-col-head">
              {column.title}
              <span>{column.count}</span>
            </div>

            {column.cards.map((card) => (
              <div className="saas-card" key={card.title}>
                <span className={`saas-tag tag-${card.tone}`}>{card.tag}</span>
                <strong>{card.title}</strong>
                <div className="saas-card-foot">
                  <span className="saas-avatar">{card.initials}</span>
                  <span className="saas-lines">
                    <i />
                    <i />
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default SaasShowcase

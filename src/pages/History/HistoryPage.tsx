import { PageHeader } from '../../components/common/PageHeader'

export function HistoryPage() {
  return (
    <div className="page-section">
      <PageHeader
        title="Price History"
        description="Placeholder page for future price tracking and trend analytics."
      />

      <section className="placeholder-panel">
        <h2>Future Price Tracking Section</h2>
        <p>
          Upcoming iterations will visualize historical grocery pricing trends, alerts, and timeline
          comparisons.
        </p>
      </section>
    </div>
  )
}

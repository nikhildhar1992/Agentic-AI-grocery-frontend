import { PageHeader } from '../../components/common/PageHeader'

export function SettingsPage() {
  return (
    <div className="page-section">
      <PageHeader
        title="Settings"
        description="Placeholder page prepared for future user preferences and app customization."
      />

      <section className="placeholder-panel">
        <h2>Settings Placeholder</h2>
        <p>
          Future versions will include units, locale, notifications, and personalized shopping
          preferences.
        </p>
      </section>
    </div>
  )
}

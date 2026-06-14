import { FeatureCard } from '../../components/common/FeatureCard'
import { PageHeader } from '../../components/common/PageHeader'

const futureFeatures = [
  {
    title: 'Compare Prices',
    description: 'Search products and instantly compare prices across nearby grocery stores.',
  },
  {
    title: 'Price History',
    description: 'Track pricing trends to identify the best times to buy your regular items.',
  },
  {
    title: 'Grocery Basket Optimization',
    description: 'Split your basket by store to minimize total spend and maximize savings.',
  },
  {
    title: 'AI Recommendations',
    description: 'Get personalized shopping suggestions powered by future AI workflows.',
  },
]

export function HomePage() {
  return (
    <div className="page-section">
      <PageHeader
        title="Grocery Price Comparison Platform"
        description="Welcome! This Phase 1 frontend foundation establishes the core experience for a future grocery intelligence product."
      />

      <section className="welcome-panel">
        <h2>Welcome</h2>
        <p>
          Explore the initial product shell, compare mock grocery prices, and review placeholder
          sections prepared for upcoming platform capabilities.
        </p>
      </section>

      <section>
        <h2 className="section-title">Future Feature Roadmap</h2>
        <div className="feature-grid">
          {futureFeatures.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

import { EmptyState } from '../../components/common/EmptyState'
import { PageHeader } from '../../components/common/PageHeader'
import { useComparisonSearch } from '../../hooks/useComparisonSearch'
import { formatUsd } from '../../utils/formatters'

export function ComparePage() {
  const { query, setQuery, submittedQuery, results, hasSearched, handleSearch } =
    useComparisonSearch()

  return (
    <div className="page-section">
      <PageHeader
        title="Compare Grocery Prices"
        description="Search for a product to see local mock price comparisons."
      />

      <section className="compare-search-panel">
        <form className="compare-search-form" onSubmit={handleSearch}>
          <label htmlFor="comparison-query">Product search</label>
          <div className="compare-search-row">
            <input
              id="comparison-query"
              type="search"
              placeholder="Try: apples or bread"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit">Search</button>
          </div>
        </form>
      </section>

      {!hasSearched && (
        <EmptyState
          title="Start with a search"
          description="No comparison results yet. Search a product to populate this table."
        />
      )}

      {hasSearched && results.length === 0 && (
        <EmptyState
          title="No results found"
          description={`No mock records currently match "${submittedQuery}".`}
        />
      )}

      {results.length > 0 && (
        <section className="table-panel" aria-label="Mock comparison table">
          <h2 className="section-title">Mock Comparison Results</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Store</th>
                  <th>Product</th>
                  <th>Size</th>
                  <th>Price</th>
                  <th>Unit Price</th>
                  <th>Status</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {results.map((entry) => (
                  <tr key={entry.id}>
                    <td>{entry.store}</td>
                    <td>{entry.productName}</td>
                    <td>{entry.size}</td>
                    <td>{formatUsd(entry.price)}</td>
                    <td>{entry.unitPrice}</td>
                    <td>{entry.inStock ? 'In stock' : 'Out of stock'}</td>
                    <td>{entry.updatedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  )
}

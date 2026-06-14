import { mockComparisonData } from './mockComparisonData'

export function getComparisonsByQuery(query: string) {
  const search = query.trim().toLowerCase()

  if (!search) {
    return []
  }

  return mockComparisonData.filter((entry) => entry.productName.toLowerCase().includes(search))
}

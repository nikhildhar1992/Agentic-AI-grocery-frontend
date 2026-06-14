import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'

import { getComparisonsByQuery } from '../services/comparisonService'

export function useComparisonSearch() {
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')

  const results = useMemo(() => getComparisonsByQuery(submittedQuery), [submittedQuery])

  const handleSearch = (event: FormEvent) => {
    event.preventDefault()
    setSubmittedQuery(query)
  }

  return {
    query,
    setQuery,
    submittedQuery,
    results,
    hasSearched: submittedQuery.trim().length > 0,
    handleSearch,
  }
}

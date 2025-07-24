'use client'

import { useState, useEffect } from 'react'

interface PropertyStats {
  totalUnits: number
  availableUnits: number
  soldUnits: number
  reservedUnits: number
  preSoldPercentage: number
  startingPrice: number
  availabilityStatus: 'available' | 'sold_out'
}

interface PropertyStatsResponse {
  success: boolean
  data?: PropertyStats
  error?: string
}

export function usePropertyStats(refreshInterval = 30000) {
  const [stats, setStats] = useState<PropertyStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/properties/stats')
      const result: PropertyStatsResponse = await response.json()
      
      if (result.success && result.data) {
        setStats(result.data)
        setError(null)
      } else {
        setError(result.error || 'Failed to fetch property statistics')
      }
    } catch (err) {
      setError('Network error while fetching property statistics')
      console.error('Error fetching property stats:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()

    // Set up automatic refresh
    if (refreshInterval > 0) {
      const interval = setInterval(fetchStats, refreshInterval)
      return () => clearInterval(interval)
    }
  }, [refreshInterval])

  const refetch = () => {
    setLoading(true)
    fetchStats()
  }

  return {
    stats,
    loading,
    error,
    refetch
  }
}

// Hook for updating property status (admin use)
export function usePropertyStatusUpdate() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updatePropertyStatus = async (
    propertyId: string, 
    status: 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'OFF_MARKET',
    reason?: string
  ) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/properties/${propertyId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status, reason }),
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || 'Failed to update property status')
      }

      return result.data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return {
    updatePropertyStatus,
    loading,
    error
  }
}
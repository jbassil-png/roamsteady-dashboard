"use client"

import { useEffect, useState, useCallback } from "react"
import Header from "@/components/dashboard/Header"
import Footer from "@/components/dashboard/Footer"
import KpiGrid from "@/components/dashboard/KpiGrid"
import RevenueChart from "@/components/dashboard/RevenueChart"
import OccupancyChart from "@/components/dashboard/OccupancyChart"
import ReservationsTable from "@/components/dashboard/ReservationsTable"
import ShipmentsTable from "@/components/dashboard/ShipmentsTable"
import { transformRevenueData, transformOccupancyData, transformKpiData } from "@/lib/transformers"

export default function DashboardPage() {
  const [kpis, setKpis] = useState(null)
  const [revenue, setRevenue] = useState([])
  const [occupancy, setOccupancy] = useState([])
  const [reservations, setReservations] = useState([])
  const [shipments, setShipments] = useState([])
  const [loading, setLoading] = useState(true)
  const [lastRefresh, setLastRefresh] = useState(new Date().toISOString())
  const [errors, setErrors] = useState({
    kpis: false,
    revenue: false,
    occupancy: false,
    reservations: false,
    shipments: false,
  })

  const fetchDashboardData = useCallback(async () => {
    setLoading(true)
    setErrors({ kpis: false, revenue: false, occupancy: false, reservations: false, shipments: false })

    try {
      const [kpisRes, revenueRes, occupancyRes, reservationsRes, shipmentsRes] = await Promise.all([
        fetch("/api/kpis")
          .then((r) => r.json())
          .catch(() => ({ success: false })),
        fetch("/api/revenue")
          .then((r) => r.json())
          .catch(() => ({ success: false })),
        fetch("/api/occupancy")
          .then((r) => r.json())
          .catch(() => ({ success: false })),
        fetch("/api/reservations")
          .then((r) => r.json())
          .catch(() => ({ success: false })),
        fetch("/api/shipments")
          .then((r) => r.json())
          .catch(() => ({ success: false })),
      ])

      if (kpisRes.success) {
        setKpis(kpisRes.data)
      } else {
        setErrors((prev) => ({ ...prev, kpis: true }))
      }

      if (revenueRes.success) {
        setRevenue(transformRevenueData(revenueRes.data))
      } else {
        setErrors((prev) => ({ ...prev, revenue: true }))
      }

      if (occupancyRes.success) {
        setOccupancy(transformOccupancyData(occupancyRes.data))
      } else {
        setErrors((prev) => ({ ...prev, occupancy: true }))
      }

      if (reservationsRes.success) {
        setReservations(reservationsRes.data)
      } else {
        setErrors((prev) => ({ ...prev, reservations: true }))
      }

      if (shipmentsRes.success) {
        setShipments(shipmentsRes.data)
      } else {
        setErrors((prev) => ({ ...prev, shipments: true }))
      }

      setLastRefresh(new Date().toISOString())
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  return (
    <main className="min-h-screen bg-[var(--rs-bg)] p-4 md:p-6 lg:p-8">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-6 lg:gap-8">
        <Header onRefresh={fetchDashboardData} />

        <KpiGrid
          kpis={kpis ? transformKpiData(kpis) : undefined}
          loading={loading}
          error={errors.kpis}
          onRetry={fetchDashboardData}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <RevenueChart data={revenue} loading={loading} error={errors.revenue} onRetry={fetchDashboardData} />
          <OccupancyChart data={occupancy} loading={loading} error={errors.occupancy} onRetry={fetchDashboardData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <ReservationsTable
            data={reservations}
            loading={loading}
            error={errors.reservations}
            onRetry={fetchDashboardData}
          />
          <ShipmentsTable data={shipments} loading={loading} error={errors.shipments} onRetry={fetchDashboardData} />
        </div>

        <Footer lastRefresh={lastRefresh} />
      </div>
    </main>
  )
}

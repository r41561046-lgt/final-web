import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { MapPin, Navigation, Car, IndianRupee, TrendingUp } from 'lucide-react'

// Revalidate every 5 minutes — no force-dynamic DB hit on every load
export const revalidate = 300
export const metadata: Metadata = { title: 'Dashboard' }

async function getStats() {
  const [cities, routes, vehicles] = await Promise.all([
    prisma.city.count({ where: { isActive: true } }).catch(() => 0),
    prisma.route.count({ where: { isActive: true } }).catch(() => 0),
    prisma.vehicle.count({ where: { isActive: true } }).catch(() => 0),
  ])
  return { cities, routes, vehicles }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const cards = [
    { label: 'Active Cities',   value: stats.cities,   icon: MapPin,      href: '/admin/cities',   color: 'text-green-600 bg-green-50' },
    { label: 'Active Routes',   value: stats.routes,   icon: Navigation,  href: '/admin/routes',   color: 'text-indigo-600 bg-indigo-50' },
    { label: 'Active Vehicles', value: stats.vehicles, icon: Car,         href: '/admin/vehicles', color: 'text-orange-600 bg-orange-50' },
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Overview of your taxi service.</p>
      </div>

      {/* Stats — only 3 light queries */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {cards.map((card) => (
          <Link key={card.label} href={card.href}
            className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all group">
            <div className={`inline-flex p-2 rounded-lg ${card.color} mb-3`}>
              <card.icon className="w-5 h-5" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{card.value}</div>
            <div className="text-xs text-gray-500 mt-0.5 leading-tight">{card.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick actions + Pricing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#f59e0b]" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { href: '/admin/cities/new',      label: '+ Add City' },
              { href: '/admin/routes/new',      label: '+ Add Route' },
              { href: '/admin/vehicles/new',    label: '+ Add Vehicle' },
              { href: '/admin/blog/categories', label: '+ Add Category' },
              { href: '/admin/pricing',         label: 'Manage Pricing' },
              { href: '/admin/seo',             label: 'SEO Settings' },
            ].map((a) => (
              <Link key={a.href} href={a.href}
                className="px-3 py-2 text-sm font-medium text-center border border-gray-200 rounded-lg hover:bg-[#0a1628] hover:text-white hover:border-[#0a1628] transition-all">
                {a.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-[#0a1628] rounded-xl p-5 text-white">
          <h2 className="font-semibold mb-2 flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-[#f59e0b]" />
            Pricing Notice
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Set route-specific prices under <strong className="text-white">Route Pricing</strong>.
            Vehicle base rates are configured under <strong className="text-white">Vehicles</strong>.
            Public fare pages update automatically when you save changes.
          </p>
          <Link href="/admin/pricing"
            className="mt-3 inline-block text-xs text-[#f59e0b] hover:text-[#fbbf24] font-medium">
            Go to Pricing →
          </Link>
        </div>
      </div>
    </div>
  )
}

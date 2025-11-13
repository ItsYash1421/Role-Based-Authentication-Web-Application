'use client'

import { useEffect, useState } from 'react'
import { itemsAPI } from '@/lib/api'
import ItemsTable from '@/components/ItemsTable'

type User = {
  id: string
  name: string
  email: string
  role: string
}

type Item = {
  _id: string
  title: string
  description: string
  category: string
  status: string
  priority: string
  createdAt: string
  userId?: {
    name: string
    email: string
  }
}

type AdminStats = {
  totalItems: number
  totalUsers: number
  itemsByStatus: Array<{ _id: string; count: number }>
  itemsByCategory: Array<{ _id: string; count: number }>
  recentItems: Item[]
}

export default function AdminDashboard({ user }: { user: User | null }) {
  const [items, setItems] = useState<Item[]>([])
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')

  const fetchItems = async () => {
    try {
      setLoading(true)
      const response = await itemsAPI.getAllItems({
        page,
        limit: 10,
        search,
        category: categoryFilter,
        status: statusFilter,
        priority: priorityFilter
      })
      setItems(response.data.items)
      setTotalPages(response.data.pagination.pages)
    } catch (error) {
      console.error('Error fetching items:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await itemsAPI.getAdminStats()
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  useEffect(() => {
    fetchItems()
    fetchStats()
  }, [page, search, categoryFilter, statusFilter, priorityFilter])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return
    
    try {
      await itemsAPI.adminDeleteItem(id)
      fetchItems()
      fetchStats()
    } catch (error) {
      console.error('Error deleting item:', error)
    }
  }

  const getStatusCount = (status: string) => {
    return stats?.itemsByStatus.find(s => s._id === status)?.count || 0
  }

  const getCategoryCount = (category: string) => {
    return stats?.itemsByCategory.find(c => c._id === category)?.count || 0
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      {/* Admin Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg shadow-lg p-6 mb-6 text-white">
        <h2 className="text-2xl font-bold mb-2">
          Admin Dashboard - Welcome, {user?.name}!
        </h2>
        <p className="text-purple-100">
          You have full access to manage all users and items
        </p>
      </div>

      {/* Admin Stats Cards */}
      {stats && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
              <div className="text-sm font-medium text-gray-500">Total Users</div>
              <div className="text-3xl font-bold text-gray-900">{stats.totalUsers}</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
              <div className="text-sm font-medium text-gray-500">Total Items</div>
              <div className="text-3xl font-bold text-gray-900">{stats.totalItems}</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-600">
              <div className="text-sm font-medium text-gray-500">Pending Items</div>
              <div className="text-3xl font-bold text-gray-900">{getStatusCount('Pending')}</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
              <div className="text-sm font-medium text-gray-500">Completed Items</div>
              <div className="text-3xl font-bold text-gray-900">{getStatusCount('Completed')}</div>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Items by Status</h3>
              <div className="space-y-3">
                {stats.itemsByStatus.map((item) => (
                  <div key={item._id} className="flex justify-between items-center">
                    <span className="text-gray-600">{item._id}</span>
                    <span className="font-semibold text-gray-900">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Items by Category</h3>
              <div className="space-y-3">
                {stats.itemsByCategory.map((item) => (
                  <div key={item._id} className="flex justify-between items-center">
                    <span className="text-gray-600">{item._id}</span>
                    <span className="font-semibold text-gray-900">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Items */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Items</h3>
            <div className="space-y-3">
              {stats.recentItems.map((item) => (
                <div key={item._id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <div className="font-medium text-gray-900">{item.title}</div>
                    <div className="text-sm text-gray-500">
                      by {item.userId?.name} - {item.category}
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    item.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* All Items Section */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">All Users' Items</h3>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Categories</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Shopping">Shopping</option>
            <option value="Other">Other</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      {/* Items Table */}
      <ItemsTable
        items={items}
        loading={loading}
        onEdit={() => {}}
        onDelete={handleDelete}
        isAdmin={true}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 space-x-2">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 border rounded-md disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 border rounded-md disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

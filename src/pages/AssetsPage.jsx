
import { useEffect, useState } from 'react'
import api from '../services/api'

function AssetsPage() {
  const [assets, setAssets] = useState([])
  const [categories, setCategories] = useState([])
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const [assetResponse, categoryResponse, departmentResponse] =
          await Promise.all([
            api.get('assets/'),
            api.get('categories/'),
            api.get('departments/'),
          ])

        const getList = (response) => {
          const data = response.data
          return Array.isArray(data) ? data : data.results || []
        }

        setAssets(getList(assetResponse))
        setCategories(getList(categoryResponse))
        setDepartments(getList(departmentResponse))
      } catch (err) {
        setError('Failed to load assets. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchAssets()
  }, [])

  const getName = (items, id) => {
    const item = items.find((entry) => entry.id === id)
    return item ? item.name : 'Unknown'
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'ACTIVE':
        return 'active'
      case 'UNDER_MAINTENANCE':
        return 'under-maintenance'
      case 'RETIRED':
        return 'retired'
      default:
        return ''
    }
  }

  const activeCount = assets.filter(
    (asset) => asset.status === 'ACTIVE'
  ).length

  const maintenanceCount = assets.filter(
    (asset) => asset.status === 'UNDER_MAINTENANCE'
  ).length

  const retiredCount = assets.filter(
    (asset) => asset.status === 'RETIRED'
  ).length

  if (loading) {
    return <div className="module-page"><p>Loading assets...</p></div>
  }

  if (error) {
    return <div className="module-page"><p className="error-message">{error}</p></div>
  }

  return (
    <div className="module-page">
      <div className="module-heading">
        <div>
          <h1>Assets</h1>
          <p>View and monitor institutional assets.</p>
        </div>
      </div>

      <div className="analytics-summary">
        <div className="analytics-card">
          <span>Total Assets</span>
          <h2>{assets.length}</h2>
        </div>

        <div className="analytics-card">
          <span>Active</span>
          <h2>{activeCount}</h2>
        </div>

        <div className="analytics-card">
          <span>Under Maintenance</span>
          <h2>{maintenanceCount}</h2>
        </div>

        <div className="analytics-card">
          <span>Retired</span>
          <h2>{retiredCount}</h2>
        </div>
      </div>

      <div className="module-panel">
        <h2>Asset Register</h2>

        {assets.length === 0 ? (
          <p>No assets have been registered yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Asset Name</th>
                  <th>Asset Number</th>
                  <th>Category</th>
                  <th>Department</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {assets.map((asset) => (
                  <tr key={asset.id}>
                    <td>{asset.name}</td>
                    <td>{asset.asset_number}</td>
                    <td>{getName(categories, asset.category)}</td>
                    <td>{getName(departments, asset.department)}</td>
                    <td>
                      <span className={`status ${getStatusClass(asset.status)}`}>
                        {(asset.status || '').replaceAll('_', ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default AssetsPage

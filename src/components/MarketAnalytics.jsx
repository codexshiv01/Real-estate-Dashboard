import { useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import EditableValue from './EditableValue'

const MarketAnalytics = () => {
  const [avgListingPrice, setAvgListingPrice] = useState(379)
  const [activeAgents, setActiveAgents] = useState(2504)
  const [closedDeals, setClosedDeals] = useState(6573)
  const [pendingDeals, setPendingDeals] = useState(3215)
  const [activeDeals, setActiveDeals] = useState(3606)
  const [propertyPriceMedian, setPropertyPriceMedian] = useState(138000)
  const [avgDaysPending, setAvgDaysPending] = useState(71)
  const [grossIncome, setGrossIncome] = useState(245000000)

  // Agent deal percentages
  const [multiAgentSeller, setMultiAgentSeller] = useState(14)
  const [multiAgentBuyer, setMultiAgentBuyer] = useState(6)
  const [duelAgent, setDuelAgent] = useState(14)
  const [singleAgentSeller, setSingleAgentSeller] = useState(86)
  const [singleAgentBuyer, setSingleAgentBuyer] = useState(94)

  // Property listing status data
  const listingStatusData = [
    { name: 'Closed', value: 43, color: '#22c55e' },
    { name: 'Active', value: 25, color: '#3b82f6' },
    { name: 'Expire', value: 16, color: '#f59e0b' },
    { name: 'Cancelled', value: 10, color: '#ef4444' },
    { name: 'Other', value: 6, color: '#6b7280' }
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Market Analytics</h1>
      </div>

      {/* Top Metrics */}
      <div className="two-column">
        <div className="card">
          <div style={{ textAlign: 'center' }}>
            <div className="metric-label">Average Listing Price</div>
            <div className="metric-subtitle">Per Sqft.</div>
            <div className="metric-value" style={{ fontSize: '3rem', color: '#1f2937' }}>
              <EditableValue 
                value={avgListingPrice}
                onSave={setAvgListingPrice}
                type="currency"
                storageKey="avgListingPrice"
                prefix="$"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ textAlign: 'center' }}>
            <div className="metric-label"># Active Agents</div>
            <div className="metric-subtitle">(Done At least 1 Deal)</div>
            <div className="metric-value" style={{ fontSize: '3rem', color: '#dc2626' }}>
              <EditableValue 
                value={activeAgents}
                onSave={setActiveAgents}
                type="number"
                storageKey="marketActiveAgents"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Deal Status Cards */}
      <div className="status-grid">
        <div className="status-card closed">
          <div style={{ fontSize: '1.25rem', marginBottom: '8px' }}>💎 # Closed</div>
          <div className="metric-value" style={{ fontSize: '2rem', color: '#dc2626' }}>
            <EditableValue 
              value={closedDeals}
              onSave={setClosedDeals}
              type="number"
              storageKey="marketClosedDeals"
            />
          </div>
        </div>
        <div className="status-card pending">
          <div style={{ fontSize: '1.25rem', marginBottom: '8px' }}>🏆 # Pending</div>
          <div className="metric-value" style={{ fontSize: '2rem', color: '#f59e0b' }}>
            <EditableValue 
              value={pendingDeals}
              onSave={setPendingDeals}
              type="number"
              storageKey="marketPendingDeals"
            />
          </div>
        </div>
        <div className="status-card active">
          <div style={{ fontSize: '1.25rem', marginBottom: '8px' }}>📈 # Active</div>
          <div className="metric-value" style={{ fontSize: '2rem', color: '#3b82f6' }}>
            <EditableValue 
              value={activeDeals}
              onSave={setActiveDeals}
              type="number"
              storageKey="marketActiveDeals"
            />
          </div>
        </div>
      </div>

      {/* Market Details */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Property Price Market Median</div>
          <div className="metric-value">
            <EditableValue 
              value={propertyPriceMedian}
              onSave={setPropertyPriceMedian}
              type="currency"
              storageKey="propertyPriceMedian"
              prefix="$"
              suffix="K"
            />
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Avg. Days from Pending to Closed</div>
          <div className="metric-value">
            <EditableValue 
              value={avgDaysPending}
              onSave={setAvgDaysPending}
              type="number"
              storageKey="avgDaysPending"
            />
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Gross Income (Commission)</div>
          <div className="metric-value">
            <EditableValue 
              value={grossIncome}
              onSave={setGrossIncome}
              type="currency"
              storageKey="marketGrossIncome"
              prefix="$"
              suffix="M"
            />
          </div>
        </div>
      </div>

      {/* Agent Deal Distribution */}
      <div className="card">
        <h3 style={{ textAlign: 'center', marginBottom: '24px', fontSize: '1.5rem' }}>Agent Deal Distribution</h3>
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">Multiple-Agent Deal (Seller)</div>
            <div className="metric-value">
              <EditableValue 
                value={multiAgentSeller}
                onSave={setMultiAgentSeller}
                type="number"
                storageKey="multiAgentSeller"
                suffix="%"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Multiple-Agent Deal (Buyer)</div>
            <div className="metric-value">
              <EditableValue 
                value={multiAgentBuyer}
                onSave={setMultiAgentBuyer}
                type="number"
                storageKey="multiAgentBuyer"
                suffix="%"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Duel (Buyer, Seller)</div>
            <div className="metric-value">
              <EditableValue 
                value={duelAgent}
                onSave={setDuelAgent}
                type="number"
                storageKey="duelAgent"
                suffix="%"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Single Agent Deal (Seller)</div>
            <div className="metric-value">
              <EditableValue 
                value={singleAgentSeller}
                onSave={setSingleAgentSeller}
                type="number"
                storageKey="singleAgentSeller"
                suffix="%"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Single Agent Deal (Buyer)</div>
            <div className="metric-value">
              <EditableValue 
                value={singleAgentBuyer}
                onSave={setSingleAgentBuyer}
                type="number"
                storageKey="singleAgentBuyer"
                suffix="%"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Property Listing Status Chart */}
      <div className="card">
        <h3 className="chart-title">Distribution of Property Listing Status</h3>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={listingStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                dataKey="value"
              >
                {listingStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        {/* Additional Status Details */}
        <div style={{ marginTop: '24px' }}>
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-label">Closed</div>
              <div className="metric-value" style={{ color: '#22c55e' }}>
                6.57K (43%)
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Expire</div>
              <div className="metric-value" style={{ color: '#f59e0b' }}>
                1.6K (10%)
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Cancelled</div>
              <div className="metric-value" style={{ color: '#ef4444' }}>
                805 (5%)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Market Insights */}
      <div className="card">
        <h3 style={{ textAlign: 'center', marginBottom: '20px', fontSize: '1.5rem' }}>Market Insights</h3>
        <div style={{ textAlign: 'center', color: '#6b7280', padding: '40px' }}>
          <p>### CHANGE THIS ### - Add additional market insights and metrics as needed</p>
          <p>Consider adding: Market trends, Price per sqft by area, Seasonal patterns, etc.</p>
        </div>
      </div>
    </div>
  )
}

export default MarketAnalytics

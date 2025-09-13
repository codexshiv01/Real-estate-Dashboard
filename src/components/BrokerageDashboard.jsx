import { useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import EditableValue from './EditableValue'

const BrokerageDashboard = () => {
  const [closedDeal, setClosedDeal] = useState(69000000)
  const [sellSide, setSellSide] = useState(67)
  const [dualSide, setDualSide] = useState(38)
  const [buySide, setBuySide] = useState(37)
  const [closedDeals, setClosedDeals] = useState(142)
  
  const [pendingAmount, setPendingAmount] = useState(103000000)
  const [activeAmount, setActiveAmount] = useState(46000000)
  const [pendingSell, setPendingSell] = useState(78)
  const [pendingDual, setPendingDual] = useState(28)
  const [pendingBuy, setPendingBuy] = useState(19)
  const [activeDeals, setActiveDeals] = useState(71)
  
  const [priceRange, setPriceRange] = useState({ min: 1700000, max: 100000 })
  const [avgSoldPrice, setAvgSoldPrice] = useState(517000)
  
  const [totalAgents, setTotalAgents] = useState(32)
  const [activeAgents, setActiveAgents] = useState(32)
  const [inactiveAgents, setInactiveAgents] = useState(0)
  const [offices, setOffices] = useState(1)
  
  const [soldListRatio, setSoldListRatio] = useState({ all: 5.6, buySide: 4.9, buyDual: 6 })
  const [daysOnMarket, setDaysOnMarket] = useState({ all: 175, buySide: 134, buyDual: 200 })
  
  const [orgRevenue, setOrgRevenue] = useState(213000)
  const [monthlyRate, setMonthlyRate] = useState(18)
  const [weeklyRate, setWeeklyRate] = useState(4)
  const [dailyRate, setDailyRate] = useState(1)
  const [dealsPerAgent, setDealsPerAgent] = useState(5)

  // Chart data for deal types
  const dealTypeData = [
    { name: 'Sell Side', value: 45, color: '#22c55e' },
    { name: 'Buy Side', value: 30, color: '#f97316' },
    { name: 'Dual', value: 25, color: '#a855f7' }
  ]

  // Chart data for top agents
  const agentData = [
    { name: 'Chris Diaz', value: 15, color: '#1e40af' },
    { name: 'Ashley Rodriguez', value: 12, color: '#0ea5e9' },
    { name: 'Alex Chen', value: 10, color: '#06b6d4' },
    { name: 'Maria Garcia', value: 8, color: '#10b981' },
    { name: 'David Kim', value: 7, color: '#84cc16' },
    { name: 'Sarah Johnson', value: 6, color: '#eab308' },
    { name: 'Others', value: 84, color: '#6b7280' }
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">
          Brokerage Dashboard: <span className="company-name">Sterling Real Estate Group</span>
        </h1>
      </div>

      {/* Closed Deal Summary */}
      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ fontSize: '1.5rem', color: '#f59e0b', marginBottom: '8px', fontWeight: '600' }}>💰 Closed Deal</div>
          <div style={{ fontSize: '4rem', fontWeight: '800', color: '#ffffff', marginBottom: '8px' }}>
            $<EditableValue 
              value={closedDeal / 1000000}
              onSave={(val) => setClosedDeal(val * 1000000)}
              type="number"
              storageKey="closedDeal"
            />M
          </div>
          <div style={{ fontSize: '0.875rem', color: '#9ca3af', fontWeight: '500' }}>(100% allocated to Primary Agent)</div>
        </div>

        <div className="deal-stats">
          <div className="deal-stat">
            <div className="deal-type">🏠 # Sell Side</div>
            <div className="deal-count">
              <EditableValue 
                value={sellSide}
                onSave={setSellSide}
                type="number"
                storageKey="sellSide"
              />
            </div>
          </div>
          <div className="deal-stat">
            <div className="deal-type">⚖️ # Dual Side</div>
            <div className="deal-count">
              <EditableValue 
                value={dualSide}
                onSave={setDualSide}
                type="number"
                storageKey="dualSide"
              />
            </div>
          </div>
          <div className="deal-stat">
            <div className="deal-type">🔑 # Buy Side</div>
            <div className="deal-count">
              <EditableValue 
                value={buySide}
                onSave={setBuySide}
                type="number"
                storageKey="buySide"
              />
            </div>
          </div>
          <div className="deal-stat">
            <div className="deal-type">💎 Closed Deal</div>
            <div className="deal-count">
              <EditableValue 
                value={closedDeals}
                onSave={setClosedDeals}
                type="number"
                storageKey="closedDeals"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Pending and Active */}
      <div className="two-column">
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '1.25rem', color: '#f59e0b', marginBottom: '8px', fontWeight: '600' }}>🏆 Pending</div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '8px' }}>
              $<EditableValue 
                value={pendingAmount / 1000000}
                onSave={(val) => setPendingAmount(val * 1000000)}
                type="number"
                storageKey="pendingAmount"
              />M
            </div>
            <div style={{ fontSize: '0.875rem', color: '#9ca3af', fontWeight: '500' }}>(Primary Agent)</div>
          </div>

          <div className="deal-stats">
            <div className="deal-stat">
              <div className="deal-type">🏠 Sell Side</div>
              <div className="deal-count">
                <EditableValue 
                  value={pendingSell}
                  onSave={setPendingSell}
                  type="number"
                  storageKey="pendingSell"
                />
              </div>
            </div>
            <div className="deal-stat">
              <div className="deal-type">⚖️ Dual</div>
              <div className="deal-count">
                <EditableValue 
                  value={pendingDual}
                  onSave={setPendingDual}
                  type="number"
                  storageKey="pendingDual"
                />
              </div>
            </div>
            <div className="deal-stat">
              <div className="deal-type">🔑 Buy Side</div>
              <div className="deal-count">
                <EditableValue 
                  value={pendingBuy}
                  onSave={setPendingBuy}
                  type="number"
                  storageKey="pendingBuy"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '1.25rem', color: '#ef4444', marginBottom: '8px', fontWeight: '600' }}>📈 Active</div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '8px' }}>
              $<EditableValue 
                value={activeAmount / 1000000}
                onSave={(val) => setActiveAmount(val * 1000000)}
                type="number"
                storageKey="activeAmount"
              />M
            </div>
            <div style={{ fontSize: '0.875rem', color: '#9ca3af', fontWeight: '500' }}>(Primary Agent)</div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: '800', color: '#ef4444' }}>
              <EditableValue 
                value={activeDeals}
                onSave={setActiveDeals}
                type="number"
                storageKey="activeDeals"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Price Range and Avg Sold Price */}
      <div className="two-column">
        <div className="card">
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', color: '#3b82f6', marginBottom: '16px' }}>💎📊 Range</div>
            <div className="metric-value" style={{ fontSize: '2rem' }}>
              <EditableValue 
                value={priceRange.min}
                onSave={(val) => setPriceRange(prev => ({ ...prev, min: val }))}
                type="currency"
                storageKey="priceRangeMin"
                prefix="$"
              /> - <EditableValue 
                value={priceRange.max}
                onSave={(val) => setPriceRange(prev => ({ ...prev, max: val }))}
                type="currency"
                storageKey="priceRangeMax"
                prefix="$"
                suffix="K"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', color: '#dc2626', marginBottom: '16px' }}>📊 Avg. Sold Price</div>
            <div className="metric-value" style={{ fontSize: '2rem' }}>
              <EditableValue 
                value={avgSoldPrice}
                onSave={setAvgSoldPrice}
                type="currency"
                storageKey="avgSoldPrice"
                prefix="$"
                suffix="K"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-container">
        <div className="chart-card">
          <h3 className="chart-title">Volume($) by Deal Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dealTypeData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
              >
                {dealTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '1.125rem', fontWeight: '600' }}>
            # Closed Deals <EditableValue 
              value={closedDeals}
              onSave={setClosedDeals}
              type="number"
              storageKey="closedDealsChart"
            />
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Top Agents by Volume($)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={agentData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
              >
                {agentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Agents & Offices */}
      <div className="card">
        <h3 style={{ textAlign: 'center', marginBottom: '24px', fontSize: '1.5rem' }}>Agents & Offices</h3>
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">Current Total Agents</div>
            <div className="metric-value">
              <EditableValue 
                value={totalAgents}
                onSave={setTotalAgents}
                type="number"
                storageKey="totalAgents"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Current Active Agents</div>
            <div className="metric-value">
              <EditableValue 
                value={activeAgents}
                onSave={setActiveAgents}
                type="number"
                storageKey="activeAgents"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Current Inactive Agents</div>
            <div className="metric-value">
              <EditableValue 
                value={inactiveAgents}
                onSave={setInactiveAgents}
                type="number"
                storageKey="inactiveAgents"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label"># Offices</div>
            <div className="metric-value">
              <EditableValue 
                value={offices}
                onSave={setOffices}
                type="number"
                storageKey="offices"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="two-column">
        <div className="card">
          <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Sold to List Price Ratio Change (%)</h3>
          <div className="performance-grid">
            <div className="metric-card">
              <div className="metric-label">(All Sides)</div>
              <div className="metric-value">
                <EditableValue 
                  value={soldListRatio.all}
                  onSave={(val) => setSoldListRatio(prev => ({ ...prev, all: val }))}
                  type="number"
                  storageKey="soldListRatioAll"
                  suffix="%"
                />
              </div>
              <div className="metric-subtitle">(Not a Simple Avg. of Buy and Sell)</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">(Buy Side)</div>
              <div className="metric-value">
                <EditableValue 
                  value={soldListRatio.buySide}
                  onSave={(val) => setSoldListRatio(prev => ({ ...prev, buySide: val }))}
                  type="number"
                  storageKey="soldListRatioBuy"
                  suffix="%"
                />
              </div>
              <div className="metric-subtitle">(Dual Included)</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">(Buy Side)</div>
              <div className="metric-value">
                <EditableValue 
                  value={soldListRatio.buyDual}
                  onSave={(val) => setSoldListRatio(prev => ({ ...prev, buyDual: val }))}
                  type="number"
                  storageKey="soldListRatioBuyDual"
                  suffix="%"
                />
              </div>
              <div className="metric-subtitle">(Dual Included)</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Avg. # of Days on Market (List to Close)</h3>
          <div className="performance-grid">
            <div className="metric-card">
              <div className="metric-label">(All Sides)</div>
              <div className="metric-value">
                <EditableValue 
                  value={daysOnMarket.all}
                  onSave={(val) => setDaysOnMarket(prev => ({ ...prev, all: val }))}
                  type="number"
                  storageKey="daysOnMarketAll"
                />
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-label">(Buy Side)</div>
              <div className="metric-value">
                <EditableValue 
                  value={daysOnMarket.buySide}
                  onSave={(val) => setDaysOnMarket(prev => ({ ...prev, buySide: val }))}
                  type="number"
                  storageKey="daysOnMarketBuy"
                />
              </div>
              <div className="metric-subtitle">(Dual Included)</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">(Buy Side)</div>
              <div className="metric-value">
                <EditableValue 
                  value={daysOnMarket.buyDual}
                  onSave={(val) => setDaysOnMarket(prev => ({ ...prev, buyDual: val }))}
                  type="number"
                  storageKey="daysOnMarketBuyDual"
                />
              </div>
              <div className="metric-subtitle">(Dual Included)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue and Rates */}
      <div className="card">
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Estimated Total Org. Revenue</h3>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div className="metric-subtitle">(8% overhead + 20% Brokerage share)</div>
          <div className="metric-value" style={{ fontSize: '2.5rem', color: '#059669' }}>
            <EditableValue 
              value={orgRevenue}
              onSave={setOrgRevenue}
              type="currency"
              storageKey="orgRevenue"
              prefix="$"
              suffix="K"
            />
          </div>
        </div>

        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">Property Sold Month Rate</div>
            <div className="metric-value">
              <EditableValue 
                value={monthlyRate}
                onSave={setMonthlyRate}
                type="number"
                storageKey="monthlyRate"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Property Sold Weekly Rate</div>
            <div className="metric-value">
              <EditableValue 
                value={weeklyRate}
                onSave={setWeeklyRate}
                type="number"
                storageKey="weeklyRate"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Property Sold Per Day</div>
            <div className="metric-value">
              ~<EditableValue 
                value={dailyRate}
                onSave={setDailyRate}
                type="number"
                storageKey="dailyRate"
              />
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Deals Per Agent</div>
            <div className="metric-value">
              <EditableValue 
                value={dealsPerAgent}
                onSave={setDealsPerAgent}
                type="number"
                storageKey="dealsPerAgent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Market Rank */}
      <div className="card">
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Market Rank (TTM*)</h3>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div className="metric-subtitle">(Your Company's Rank)</div>
        </div>
        <div style={{ textAlign: 'center', fontSize: '4rem' }}>
          🏆
        </div>
        <div style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.875rem', marginTop: '16px' }}>
          ### CHANGE THIS ### - Add rank input field
        </div>
      </div>
    </div>
  )
}

export default BrokerageDashboard

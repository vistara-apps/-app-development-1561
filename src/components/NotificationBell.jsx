import React, { useState } from 'react'
import { Bell, Clock } from 'lucide-react'

const NotificationBell = ({ alerts = [] }) => {
  const [showNotifications, setShowNotifications] = useState(false)

  const upcomingAlerts = alerts.filter(alert => 
    new Date(alert.expiryDate) > new Date() && 
    new Date(alert.expiryDate) <= new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 days
  )

  return (
    <div className="relative">
      <button
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative p-2 text-white hover:bg-white/20 rounded-md transition-colors"
      >
        <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
        {upcomingAlerts.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {upcomingAlerts.length}
          </span>
        )}
      </button>

      {showNotifications && (
        <div className="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white rounded-md shadow-modal py-2 z-50 max-h-96 overflow-y-auto">
          <div className="px-4 py-2 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Deal Alerts</h3>
          </div>
          
          {upcomingAlerts.length > 0 ? (
            upcomingAlerts.map(alert => (
              <div key={alert.id} className="px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0">
                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {alert.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      Expires {new Date(alert.expiryDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-4 py-6 text-center">
              <p className="text-sm text-gray-500">No upcoming deal expirations</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default NotificationBell
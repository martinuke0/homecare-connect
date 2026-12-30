'use client'

import { useState } from 'react'
import { X, Calendar, Clock } from 'lucide-react'

export default function BookingModal({ aide, onClose }: { aide: any; onClose: () => void }) {
  const [date, setDate] = useState('')
  const [hours, setHours] = useState(4)
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const total = aide.hourly * hours
  const fee = Math.round(total * 0.12)
  const payout = total - fee

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // In production: API call to create booking, charge, notify aide
  }

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <h3 className="text-2xl font-bold mb-2">Booking Requested!</h3>
          <p className="text-gray-600 mb-6">We've notified {aide.name}. You'll receive confirmation shortly.</p>
          <p className="text-sm text-gray-500 mb-4">Estimated total: ${total} (platform fee ${fee})</p>
          <button onClick={onClose} className="bg-blue-600 text-white px-6 py-2 rounded-lg">Close</button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Book {aide.name}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 flex items-center gap-1">
              <Calendar className="w-4 h-4" /> Date
            </label>
            <input
              type="date"
              required
              className="w-full border rounded-lg p-2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 flex items-center gap-1">
              <Clock className="w-4 h-4" /> Hours needed
            </label>
            <input
              type="number"
              min="2"
              max="12"
              required
              className="w-full border rounded-lg p-2"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Special notes</label>
            <textarea
              className="w-full border rounded-lg p-2"
              rows={3}
              placeholder="Medications, mobility needs, preferences..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${total}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Platform fee (12%)</span>
              <span>${fee}</span>
            </div>
            <div className="flex justify-between font-bold mt-2 border-t pt-2">
              <span>Aide receives</span>
              <span>${payout}</span>
            </div>
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700"
          >
            Confirm Booking Request
          </button>
        </form>
      </div>
    </div>
  )
}

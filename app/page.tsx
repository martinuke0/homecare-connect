'use client'

import { useState } from 'react'
import { Search, MapPin, Star, Calendar, User } from 'lucide-react'
import { aides } from '@/lib/data'
import AideCard from '@/components/AideCard'
import BookingModal from '@/components/BookingModal'

export default function Home() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('Pennsylvania')
  const [selectedAide, setSelectedAide] = useState<any>(null)

  const filtered = aides.filter(a => 
    a.location.toLowerCase().includes(location.toLowerCase()) &&
    (a.name.toLowerCase().includes(search.toLowerCase()) || a.skills.some(s => s.toLowerCase().includes(search.toLowerCase())))
  )

  return (
    <div className="min-h-screen">
      <header className="bg-blue-600 text-white py-6">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <User className="w-6 h-6" /> HomeCare Connect
          </h1>
          <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium">Become an Aide</button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <section className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Reliable Home Care Where It's Needed Most</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connecting families in rural Midwest and high-senior areas with trusted aides. Demand far exceeds supply — we make matching simple.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search skills or name..."
                className="w-full pl-10 pr-4 py-3 border rounded-lg"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <select
                className="pl-10 pr-8 py-3 border rounded-lg"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option>Pennsylvania</option>
                <option>Michigan</option>
                <option>Ohio</option>
                <option>Wisconsin</option>
                <option>Texas</option>
                <option>Florida</option>
                <option>Georgia</option>
              </select>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-semibold mb-6">{filtered.length} Aides Available</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(aide => (
              <AideCard key={aide.id} aide={aide} onBook={() => setSelectedAide(aide)} />
            ))}
          </div>
          {filtered.length === 0 && <p className="text-center text-gray-500">No aides found. Try another location — supply is limited.</p>}
        </section>
      </main>

      {selectedAide && (
        <BookingModal aide={selectedAide} onClose={() => setSelectedAide(null)} />
      )}

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>© 2026 HomeCare Connect. Solving real care shortages, one match at a time.</p>
          <p className="text-sm mt-2">Target markets: Rural PA, MI, OH, WI + aging South. Profit via booking fees (10-15%).</p>
        </div>
      </footer>
    </div>
  )
}

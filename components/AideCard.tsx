import { Star } from 'lucide-react'

interface Aide {
  id: number
  name: string
  location: string
  rating: number
  reviews: number
  hourly: number
  skills: string[]
  experience: string
  bio: string
}

export default function AideCard({ aide, onBook }: { aide: Aide; onBook: () => void }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="text-xl font-semibold">{aide.name}</h4>
          <p className="text-gray-500 flex items-center gap-1 mt-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span> {aide.location}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-medium">{aide.rating}</span>
          </div>
          <p className="text-sm text-gray-500">({aide.reviews} reviews)</p>
        </div>
      </div>
      
      <p className="text-gray-600 mb-4">{aide.bio}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {aide.skills.map(skill => (
          <span key={skill} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {skill}
          </span>
        ))}
      </div>
      
      <div className="flex justify-between items-center">
        <div>
          <p className="text-2xl font-bold text-blue-600">${aide.hourly}<span className="text-sm font-normal text-gray-500">/hr</span></p>
          <p className="text-sm text-gray-500">{aide.experience} experience</p>
        </div>
        <button
          onClick={onBook}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Book Now
        </button>
      </div>
    </div>
  )
}

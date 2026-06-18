const UserCard = ({ user, onInterested, onPass, loading }) => {
  const { firstName, lastName, age, gender, bio, photoUrl, interests, skills } = user

  return (
    <div className="bg-gray-900 rounded-2xl shadow-xl overflow-hidden w-full max-w-sm">
      <div className="h-64 bg-gray-800 overflow-hidden">
        {photoUrl
          ? <img src={photoUrl} alt={firstName} className="w-full h-full object-cover" />
          : <div className="w-full h-full flex items-center justify-center text-6xl font-bold text-gray-600">
              {firstName?.[0]?.toUpperCase()}
            </div>
        }
      </div>

      <div className="p-5">
        <div className="flex items-baseline justify-between mb-1">
          <h2 className="text-white text-xl font-semibold">{firstName} {lastName}</h2>
          {age && <span className="text-gray-400 text-sm">{age}</span>}
        </div>

        {gender && <p className="text-gray-500 text-xs capitalize mb-3">{gender}</p>}

        {bio && <p className="text-gray-300 text-sm mb-4 line-clamp-3">{bio}</p>}

        {skills?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {skills.slice(0, 6).map(s => (
              <span key={s} className="bg-blue-900 text-blue-300 text-xs px-2 py-0.5 rounded-full">{s}</span>
            ))}
          </div>
        )}

        {interests?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {interests.slice(0, 5).map(i => (
              <span key={i} className="bg-pink-900 text-pink-300 text-xs px-2 py-0.5 rounded-full">{i}</span>
            ))}
          </div>
        )}

        {(onInterested || onPass) && (
          <div className="flex gap-3 mt-2">
            <button
              onClick={onPass}
              disabled={loading}
              className="flex-1 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl transition-colors"
            >
              Pass
            </button>
            <button
              onClick={onInterested}
              disabled={loading}
              className="flex-1 bg-pink-600 hover:bg-pink-700 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl transition-colors"
            >
              Interested
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserCard

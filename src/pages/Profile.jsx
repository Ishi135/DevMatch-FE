import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateUser } from '../redux/userSlice'
import UserCard from '../components/UserCard'
import api from '../utils/api'

const GENDERS = ['male', 'female', 'other']

const Toast = ({ toast }) => {
  if (!toast) return null
  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-medium shadow-lg transition-all
      ${toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
      {toast.message}
    </div>
  )
}

const TagInput = ({ label, tags, onChange }) => {
  const [input, setInput] = useState('')

  const add = () => {
    const val = input.trim()
    if (val && !tags.includes(val)) onChange([...tags, val])
    setInput('')
  }

  const remove = tag => onChange(tags.filter(t => t !== tag))

  return (
    <div>
      <label className="block text-sm text-gray-300 mb-1">{label}</label>
      <div className="bg-gray-800 rounded-lg px-3 py-2 flex flex-wrap gap-1.5 min-h-[44px]">
        {tags.map(t => (
          <span key={t} className="flex items-center gap-1 bg-pink-900 text-pink-200 text-xs px-2 py-0.5 rounded-full">
            {t}
            <button type="button" onClick={() => remove(t)} className="hover:text-white leading-none">&times;</button>
          </span>
        ))}
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add() } }}
          onBlur={add}
          placeholder={tags.length === 0 ? 'Type and press Enter…' : ''}
          className="bg-transparent text-white text-sm outline-none flex-1 min-w-[120px] placeholder-gray-500"
        />
      </div>
    </div>
  )
}

const Profile = () => {
  const dispatch  = useDispatch()
  const user      = useSelector(state => state.user)
  const [toast, setToast]     = useState(null)
  const [loading, setLoading] = useState(false)
  const [pwLoading, setPwLoading] = useState(false)

  const [form, setForm] = useState({
    firstName: '', lastName: '', age: '', gender: '',
    photoUrl: '', bio: '', interests: [], skills: [],
  })

  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '' })

  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName || '',
        lastName:  user.lastName  || '',
        age:       user.age       || '',
        gender:    user.gender    || '',
        photoUrl:  user.photoUrl  || '',
        bio:       user.bio       || '',
        interests: user.interests || [],
        skills:    user.skills    || [],
      })
    }
  }, [user])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const payload = { ...form, age: form.age ? Number(form.age) : undefined }
      const { data } = await api.patch('/profile/edit', payload)
      dispatch(updateUser(data.data))
      showToast('Profile updated!')
    } catch (err) {
      showToast(err.response?.data || 'Update failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordSubmit = async e => {
    e.preventDefault()
    setPwLoading(true)
    try {
      await api.patch('/profile/editPassword', pwForm)
      setPwForm({ oldPassword: '', newPassword: '' })
      showToast('Password changed!')
    } catch (err) {
      showToast(err.response?.data || 'Password update failed', 'error')
    } finally {
      setPwLoading(false)
    }
  }

  const inputCls = 'w-full bg-gray-800 text-white rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-pink-500 placeholder-gray-500'

  return (
    <div className="flex-1 px-6 py-8 max-w-6xl mx-auto w-full">
      <h1 className="text-white text-2xl font-bold mb-8">Your Profile</h1>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* Edit Form */}
        <div className="flex-1 space-y-8">
          <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl p-6 space-y-5">
            <h2 className="text-white font-semibold text-lg">Edit Profile</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">First name</label>
                <input name="firstName" value={form.firstName} onChange={handleChange} required placeholder="Jane" className={inputCls} />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Last name</label>
                <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe" className={inputCls} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Age</label>
                <input name="age" type="number" min="18" max="100" value={form.age} onChange={handleChange} placeholder="25" className={inputCls} />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange} className={inputCls + ' cursor-pointer'}>
                  <option value="">Select…</option>
                  {GENDERS.map(g => <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Photo URL</label>
              <input name="photoUrl" value={form.photoUrl} onChange={handleChange} placeholder="https://…" className={inputCls} />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Bio</label>
              <textarea
                name="bio" value={form.bio} onChange={handleChange}
                rows={3} placeholder="Tell other devs about yourself…"
                className={inputCls + ' resize-none'}
              />
            </div>

            <TagInput
              label="Skills"
              tags={form.skills}
              onChange={skills => setForm(f => ({ ...f, skills }))}
            />

            <TagInput
              label="Interests"
              tags={form.interests}
              onChange={interests => setForm(f => ({ ...f, interests }))}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-pink-600 hover:bg-pink-700 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl transition-colors"
            >
              {loading ? 'Saving…' : 'Save changes'}
            </button>
          </form>

          {/* Change Password */}
          <form onSubmit={handlePasswordSubmit} className="bg-gray-900 rounded-2xl p-6 space-y-4">
            <h2 className="text-white font-semibold text-lg">Change Password</h2>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Current password</label>
              <input
                type="password" value={pwForm.oldPassword}
                onChange={e => setPwForm(f => ({ ...f, oldPassword: e.target.value }))}
                required placeholder="••••••••" className={inputCls}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">New password</label>
              <input
                type="password" value={pwForm.newPassword}
                onChange={e => setPwForm(f => ({ ...f, newPassword: e.target.value }))}
                required placeholder="Must be a strong password" className={inputCls}
              />
            </div>

            <button
              type="submit"
              disabled={pwLoading}
              className="w-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl transition-colors"
            >
              {pwLoading ? 'Updating…' : 'Update password'}
            </button>
          </form>
        </div>

        {/* Live Preview */}
        <div className="lg:w-80 flex flex-col items-center gap-3">
          <p className="text-gray-500 text-sm self-start">Live preview</p>
          <UserCard user={form} />
        </div>

      </div>

      <Toast toast={toast} />
    </div>
  )
}

export default Profile

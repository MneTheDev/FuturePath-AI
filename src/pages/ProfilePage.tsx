import { useEffect, useRef, useState } from 'react'
import { Camera, Trash2, LogOut, User, Mail, Phone, Shield, Loader2, Edit2, Check } from 'lucide-react'
import { useAuthStore } from '@/hooks/useAuthStore'
import { useProfile } from '@/hooks/useProfile'
import { useLearnerProfile } from '@/hooks/useLearnerProfile'
import { UserAvatar } from '@/components/ui/UserAvatar'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'

export function ProfilePage() {
  const { user, signOut } = useAuthStore()
  const { uploading, uploadAvatar, removeAvatar } = useProfile()
  const { updateProfile, saving, error: profileError } = useLearnerProfile()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const [confirmSignOut, setConfirmSignOut] = useState(false)
  const [editing, setEditing] = useState(false)
  const [fullNameInput, setFullNameInput] = useState(user?.full_name ?? '')
  const [phoneInput, setPhoneInput] = useState(user?.phone ?? '')

  useEffect(() => {
    if (user && !editing) {
      setFullNameInput(user.full_name ?? '')
      setPhoneInput(user.phone ?? '')
    }
  }, [user, editing])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullNameInput.trim()) {
      toast.error('Full name is required')
      return
    }
    const ok = await updateProfile({
      full_name: fullNameInput.trim(),
      phone: phoneInput.trim() || undefined,
    })
    if (ok) {
      setEditing(false)
      toast.success('Profile updated!')
    } else {
      toast.error('Could not update profile. Please try again.')
    }
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    // Reset input so the same file can be re-selected after removal
    e.target.value = ''
    await uploadAvatar(file)
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/auth')
  }

  if (!user) return null

  return (
    <div className="p-4 animate-fade-in">
      <h1 className="text-xl font-bold text-[--primary] mb-1">My Profile</h1>
      <p className="text-sm text-[--on-surf-v] mb-6">Manage your account details and profile picture.</p>

      {/* ── Avatar section ─────────────────────────────── */}
      <div className="card mb-4 flex flex-col items-center py-6">
        <div className="relative mb-4">
          <UserAvatar
            avatarUrl={user.avatar_url}
            fullName={user.full_name}
            size={96}
          />

          {/* Upload button overlay */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            aria-label="Change profile picture"
            className="absolute bottom-0 right-0 w-8 h-8 bg-[--primary] rounded-full flex items-center justify-center border-2 border-white shadow-md hover:bg-[--primary-c] transition-colors disabled:opacity-60"
            title="Change profile picture"
          >
            {uploading
              ? <Loader2 size={14} className="text-white animate-spin" />
              : <Camera size={14} className="text-white" />
            }
          </button>
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="text-center mb-4">
          <div className="font-bold text-base text-[--on-bg]">{user.full_name}</div>
          <div className="text-sm text-[--on-surf-v]">{user.email}</div>
          <span className={`tag mt-2 inline-block ${user.role === 'admin' ? 'tag-purple' : 'tag-blue'}`}>
            {user.role === 'admin' ? '⚙️ Admin' : '👤 Member'}
          </span>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 w-full max-w-xs">
          <button
            className="btn btn-primary btn-sm flex-1 gap-1.5"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            <Camera size={13} />
            {uploading ? 'Uploading…' : user.avatar_url ? 'Change Photo' : 'Add Photo'}
          </button>
          {user.avatar_url && (
            <button
              type="button"
              className="btn btn-outline btn-sm gap-1.5"
              onClick={removeAvatar}
              disabled={uploading}
              aria-label="Remove profile picture"
              title="Remove profile picture"
            >
              <Trash2 size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <p className="text-[10px] text-[--outline] mt-3 text-center">
          JPG, PNG, WebP or GIF · Max 5 MB
        </p>
      </div>

      {/* ── Account details ────────────────────────────── */}
      <div className="card mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-sm text-[--primary]">Account Details</h3>
          {!editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="btn btn-outline btn-sm gap-1 text-xs"
            >
              <Edit2 size={12} aria-hidden="true" /> Edit Profile
            </button>
          )}
        </div>

        {profileError && (
          <div role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-2.5 mb-3">
            {profileError}
          </div>
        )}

        {editing ? (
          <form onSubmit={handleSaveProfile} className="space-y-3">
            <div>
              <label htmlFor="profile-full-name" className="label">Full Name *</label>
              <input
                id="profile-full-name"
                className="input"
                value={fullNameInput}
                onChange={e => setFullNameInput(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="profile-phone" className="label">Phone Number (Optional)</label>
              <input
                id="profile-phone"
                className="input"
                placeholder="+268 7xxx xxxx"
                value={phoneInput}
                onChange={e => setPhoneInput(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={saving} className="btn btn-primary btn-sm flex-1 gap-1">
                <Check size={13} aria-hidden="true" /> {saving ? 'Saving…' : 'Save Profile Changes'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false)
                  setFullNameInput(user.full_name ?? '')
                  setPhoneInput(user.phone ?? '')
                }}
                className="btn btn-outline btn-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          [
            { Icon: User,   label: 'Full Name',  value: user.full_name },
            { Icon: Mail,   label: 'Email',      value: user.email },
            { Icon: Phone,  label: 'Phone',      value: user.phone ?? 'Not set' },
            { Icon: Shield, label: 'Role',       value: user.role === 'admin' ? 'Administrator' : 'Member' },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 py-2.5 border-b border-[--surf-cont] last:border-0">
              <div className="w-8 h-8 rounded-lg bg-[--surf-low] flex items-center justify-center flex-shrink-0">
                <Icon size={15} className="text-[--primary]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-[--outline] font-medium">{label}</div>
                <div className="text-sm font-semibold text-[--on-bg] truncate">{value}</div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ── Member since ───────────────────────────────── */}
      <div className="card card-green mb-5">
        <div className="flex items-center gap-2">
          <span className="text-xl">🗓️</span>
          <div>
            <div className="text-xs font-bold text-green-800">Member Since</div>
            <div className="text-sm text-green-900">
              {new Date(user.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Privacy & Data Rights ──────────────────────── */}
      <div className="card mb-4 text-xs text-[--on-surf-v] leading-relaxed">
        <div className="font-bold text-[--primary] mb-1">Your Data &amp; Privacy Rights</div>
        <p>
          You can request access to, correction of, or deletion of your account data via our{' '}
          <Link to="/contact" className="text-[--primary] font-semibold underline">
            Contact page
          </Link>
          . Read our{' '}
          <Link to="/privacy-policy" className="text-[--primary] font-semibold underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      {/* ── Sign out ───────────────────────────────────── */}
      {!confirmSignOut ? (
        <button
          className="btn btn-outline btn-full gap-2 text-red-600 border-red-200 hover:bg-red-50"
          onClick={() => setConfirmSignOut(true)}
        >
          <LogOut size={15} /> Sign Out
        </button>
      ) : (
        <div className="card" style={{ borderColor: '#fee2e2', background: '#fff5f5' }}>
          <p className="text-sm font-semibold text-red-700 mb-3 text-center">Are you sure you want to sign out?</p>
          <div className="flex gap-2">
            <button className="btn flex-1" style={{ background: '#dc2626', color: '#fff' }} onClick={handleSignOut}>
              Yes, Sign Out
            </button>
            <button className="btn btn-outline flex-1" onClick={() => setConfirmSignOut(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

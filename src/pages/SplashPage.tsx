import { useNavigate } from 'react-router-dom'
import './SplashPage.css'

export default function SplashPage() {
  const navigate = useNavigate()

  return (
    <div className="splash-page">
      <div className="splash-background">
        <div className="splash-gradient" />
        <div className="splash-pattern" />
        <div className="splash-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>
      </div>

      <main className="splash-content">
        <div className="splash-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4L8 12v12l16 8 16-8V12L24 4z" fill="currentColor" opacity="0.9"/>
              <path d="M24 24V4L8 12l16 8zM24 24l16-8V12L24 24z" fill="currentColor" opacity="0.6"/>
            </svg>
          </div>
          <h1 className="splash-title">Savvy Plumb</h1>
          <p className="splash-tagline">Professional Plumbing Solutions at Your Fingertips</p>
        </div>

        <div className="splash-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/login')}
          >
            Sign In
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate('/signup')}
          >
            Create Account
          </button>
        </div>

        <p className="splash-footer">
          Trusted by homeowners & businesses nationwide
        </p>
      </main>
    </div>
  )
}

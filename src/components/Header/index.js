import Cookies from 'js-cookie'
import {withRouter, Link} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {FaBriefcase} from 'react-icons/fa'
import {FiLogOut} from 'react-icons/fi'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="navbar-container">
      <Link to="/" className="link-item">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="website-logo"
        />
      </Link>

      <ul className="nav-menu">
        <Link to="/" className="link-item">
          <li className="nav-item">Home</li>
        </Link>

        <Link to="/jobs" className="link-item">
          <li className="nav-item">Jobs</li>
        </Link>
      </ul>

      <button type="button" className="logout-button" onClick={onClickLogout}>
        Logout
      </button>

      <ul className="mobile-menu">
        <Link to="/" className="link-item">
          <li>
            <AiFillHome className="mobile-icon" />
          </li>
        </Link>

        <Link to="/jobs" className="link-item">
          <li>
            <FaBriefcase className="mobile-icon" />
          </li>
        </Link>

        <li>
          <button
            type="button"
            className="mobile-logout"
            onClick={onClickLogout}
          >
            <FiLogOut className="mobile-icon" />
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default withRouter(Header)

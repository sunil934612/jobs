import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import './index.css'

class Profile extends Component {
  state = {
    profileDetails: {},
    isLoading: true,
    isError: false,
  }

  componentDidMount() {
    this.getProfile()
  }

  getProfile = async () => {
    this.setState({isLoading: true, isError: false})

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)

      if (response.ok === true) {
        const data = await response.json()

        const updatedData = {
          name: data.profile_details.name,
          profileImageUrl: data.profile_details.profile_image_url,
          shortBio: data.profile_details.short_bio,
        }

        this.setState({
          profileDetails: updatedData,
          isLoading: false,
          isError: false,
        })
      } else {
        this.setState({isLoading: false, isError: true})
      }
    } catch {
      this.setState({isLoading: false, isError: true})
    }
  }

  renderProfileView = () => {
    const {profileDetails} = this.state

    return (
      <div className="ProfileBg">
        <div className="profile_details">
          <img
            src={profileDetails.profileImageUrl}
            className="profileImageUrl"
            alt="profile"
          />
          <h3 className="Profilename">{profileDetails.name}</h3>
          <p className="shortBio">{profileDetails.shortBio}</p>
        </div>
      </div>
    )
  }

  render() {
    const {isLoading, isError} = this.state

    if (isLoading) {
      return (
        <div className="loader-container" data-testid="loader">
          <Loader type="ThreeDots" color="white" height="40" width="40" />
        </div>
      )
    }

    if (isError) {
      return (
        <div className="profile-failure">
          <button
            type="button"
            onClick={this.getProfile}
            className="RetryButton"
          >
            Retry
          </button>
        </div>
      )
    }

    return this.renderProfileView()
  }
}

export default Profile

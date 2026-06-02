import Loader from 'react-loader-spinner'
import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsStarFill, BsBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import Header from '../Header'
import SimilerJobs from '../SimilerJobs'
import './index.css'

class JobDetails extends Component {
  state = {
    jobsList: {},
    isLoading: true,
    similerJobs: [],
    isError: false,
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({isLoading: true, isError: false})

    try {
      const jwtToken = Cookies.get('jwt_token')
      const {match} = this.props
      const {id} = match.params

      const apiUrl = `https://apis.ccbp.in/jobs/${id}`

      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }

      const response = await fetch(apiUrl, options)

      if (!response.ok) {
        throw new Error('Failed to fetch')
      }

      const data = await response.json()

      const job = data.job_details

      const updatedSimilerDatd = data.similar_jobs.map(each => ({
        id: each.id,
        title: each.title,
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        location: each.location,
        rating: each.rating,
        jobDescription: each.job_description,
      }))

      const updatedData = {
        id: job.id,
        title: job.title,
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        location: job.location,
        rating: job.rating,
        packagePerAnnum: job.package_per_annum,
        jobDescription: job.job_description,
        companyWebsiteUrl: job.company_website_url,
        skills: job.skills,
        lifeAtCompany: job.life_at_company,
      }

      this.setState({
        jobsList: updatedData,
        similerJobs: updatedSimilerDatd,
        isLoading: false,
        isError: false,
      })
    } catch (error) {
      this.setState({
        isLoading: false,
        isError: true,
      })
    }
  }

  renderJobDetailsView = () => {
    const {jobsList, similerJobs} = this.state

    return (
      <div className="job-details-wrapper">
        {/* Job Details */}
        <div className="listJobDetailss">
          <div className="detailsOfJobs">
            <img
              src={jobsList.companyLogoUrl}
              alt="job details company logo"
              className="companyLogoUrl"
            />
            <div className="titleDescrption">
              <h1 className="title">{jobsList.title}</h1>
              <div className="ratingIcons">
                <BsStarFill className="starIcon" />
                <p className="rating">{jobsList.rating}</p>
              </div>
            </div>
          </div>

          <div className="jobDetailsList">
            <div className="joblocations">
              <div className="locationDetails">
                <MdLocationOn className="locationIcons" />
                <p className="location">{jobsList.location}</p>
              </div>
              <div className="locationDetails">
                <BsBriefcaseFill className="locationIcons" />
                <p className="employmentType">{jobsList.employmentType}</p>
              </div>
            </div>
            <p className="packagePerAnnum">{jobsList.packagePerAnnum}</p>
          </div>

          <hr className="divider" />

          <div className="visit-containerss">
            <h1 className="Description">Description</h1>
            <div>
              <a
                href={jobsList.companyWebsiteUrl}
                target="_blank"
                rel="noreferrer"
                className="visit-link"
              >
                visit
              </a>
            </div>
          </div>

          <p className="jobDescription">{jobsList.jobDescription}</p>

          <h1 className="Description">Skills</h1>
          <ul className="skills-list">
            {jobsList.skills &&
              jobsList.skills.map(skill => (
                <li key={skill.name} className="skill-item">
                  <img
                    src={skill.image_url}
                    alt={skill.name}
                    className="skill-image"
                  />
                  <p className="location">{skill.name}</p>
                </li>
              ))}
          </ul>

          <h1 className="Description">Life at Company</h1>
          <div className="life-container">
            <p className="jobDescription">
              {jobsList.lifeAtCompany?.description}
            </p>
            <img
              src={jobsList.lifeAtCompany?.image_url}
              alt="life at company"
              className="life-image"
            />
          </div>
        </div>

        {/* Similar Jobs */}
        <div className="similar-jobs-section">
          <h1 className="similerJobsHeading">Similar Jobs</h1>
          <SimilerJobs similerJobs={similerJobs} />
        </div>
      </div>
    )
  }

  render() {
    const {isLoading, isError} = this.state

    if (isLoading) {
      return (
        <>
          <Header />
          <div className="jobs-container">
            <div className="loader-containers" data-testid="loader">
              <div className="ring-loader"></div>
            </div>
          </div>
        </>
      )
    }

    if (isError) {
      return (
        <>
          <Header />
          <div className="jobs-container">
            <div className="failure-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
                alt="failure view"
                className="failure-img"
              />
              <h1 className="failure-heading">Oops! Something Went Wrong</h1>
              <p className="failure-description">
                We cannot seem to find the page you are looking for.
              </p>
              <button
                type="button"
                className="RetryButton"
                onClick={this.getJobs}
              >
                Retry
              </button>
            </div>
          </div>
        </>
      )
    }

    return (
      <>
        <Header />
        <div className="jobs-container">{this.renderJobDetailsView()}</div>
      </>
    )
  }
}

export default JobDetails

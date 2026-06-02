import {BsSearch, BsStarFill, BsBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import './index.css'
import Sidebar from '../Sidebar'
import Header from '../Header'

class Jobs extends Component {
  state = {
    jobsList: [],
    selectedEmploymentTypes: [],
    selectedSalaryTypes: '',
    isLoading: true,
    isError: false,
    searchInput: '',
  }

  componentDidMount() {
    this.getJobs()
  }

  onSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = () => {
    this.getJobs()
  }

  onChangeEmploymentType = id => {
    this.setState(prevState => {
      const isSelected = prevState.selectedEmploymentTypes.includes(id)

      const updatedList = isSelected
        ? prevState.selectedEmploymentTypes.filter(each => each !== id)
        : [...prevState.selectedEmploymentTypes, id]

      return {selectedEmploymentTypes: updatedList}
    }, this.getJobs)
  }

  onChangeSalaryType = id => {
    this.setState({selectedSalaryTypes: id}, this.getJobs)
  }

  getJobs = async () => {
    this.setState({isLoading: true, isError: false})

    try {
      const jwtToken = Cookies.get('jwt_token')

      const {selectedEmploymentTypes, selectedSalaryTypes, searchInput} =
        this.state

      const employmentTypeQuery = selectedEmploymentTypes.join(',')
      const minimumPackage = selectedSalaryTypes

      const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypeQuery}&minimum_package=${minimumPackage}&search=${searchInput}`

      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }

      const response = await fetch(apiUrl, options)

      if (response.ok === true) {
        const data = await response.json()

        const updatedData = data.jobs.map(job => ({
          id: job.id,
          title: job.title,
          companyLogoUrl: job.company_logo_url,
          employmentType: job.employment_type,
          location: job.location,
          rating: job.rating,
          packagePerAnnum: job.package_per_annum,
          jobDescription: job.job_description,
        }))

        this.setState({
          jobsList: updatedData,
          isLoading: false,
          isError: false,
        })
      } else {
        this.setState({
          isLoading: false,
          isError: true,
          jobsList: [],
        })
      }
    } catch (error) {
      this.setState({
        isLoading: false,
        isError: true,
        jobsList: [],
      })
    }
  }

  renderJobsContent = () => {
    const {jobsList, isLoading, isError} = this.state

    if (isLoading) {
      return (
        <div className="jobs-container">
          <div className="loader-containers" data-testid="loader">
            <div className="ring-loader"></div>
          </div>
        </div>
      )
    }

    if (isError) {
      return (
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
          <button type="button" className="RetryButton" onClick={this.getJobs}>
            Retry
          </button>
        </div>
      )
    }

    if (jobsList.length === 0) {
      return (
        <div className="no-jobs-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
            className="no-jobs-img"
          />
          <h1 className="no-jobs-heading">No Jobs Found</h1>
          <p className="no-jobs-description">
            We could not find any jobs. Try other filters.
          </p>
        </div>
      )
    }

    return (
      <ul>
        {jobsList.map(job => (
          <Link to={`/jobs/${job.id}`} key={job.id}>
            <li className="listJobDetails">
              <div className="detailsOfJobs">
                <img
                  src={job.companyLogoUrl}
                  alt="company logo"
                  className="companyLogoUrl"
                />
                <div className="titleDescrption">
                  <h1 className="title">{job.title}</h1>
                  <div className="ratingIcons">
                    <BsStarFill className="starIcon" />
                    <p className="rating">{job.rating}</p>
                  </div>
                </div>
              </div>

              <div className="jobDetailsList">
                <div className="joblocations">
                  <div className="locationDetails">
                    <MdLocationOn className="locationIcons" />
                    <p className="location">{job.location}</p>
                  </div>
                  <div className="locationDetails">
                    <BsBriefcaseFill className="locationIcons" />
                    <p className="employmentType">{job.employmentType}</p>
                  </div>
                </div>

                <p className="packagePerAnnum">{job.packagePerAnnum}</p>
              </div>

              <hr className="divider" />

              <h1 className="Description">Description</h1>
              <p className="jobDescription">{job.jobDescription}</p>
            </li>
          </Link>
        ))}
      </ul>
    )
  }

  render() {
    const {salaryRangesList, employmentTypesList, searchInput} = this.props

    return (
      <div>
        <Header />

        <div className="jobs-container">
          <Sidebar
            employmentTypesList={employmentTypesList}
            salaryRangesList={salaryRangesList}
            onChangeEmploymentType={this.onChangeEmploymentType}
            onChangeSalaryType={this.onChangeSalaryType}
          />

          <div className="jobs-content">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search"
                className="input"
                onChange={this.onSearch}
                value={searchInput}
              />

              <button
                type="button"
                className="search-btn"
                data-testid="searchButton"
                onClick={this.onClickSearch}
              >
                <BsSearch />
              </button>
            </div>

            {this.renderJobsContent()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs

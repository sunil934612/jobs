import './index.css'
import {BsStarFill, BsBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'

const SimilerJobs = props => {
  const {similerJobs} = props
  return (
    <>
      <ul className="similerJobsContainerList">
        {similerJobs.map(job => (
          <li key={job.id} className="jobsList">
            {/* Top */}
            <div className="top-section">
              <img
                src={job.companyLogoUrl}
                alt="similar job company logo"
                className="companyLogoUrl"
              />

              <div className="similerJobstitleIcon">
                <h1 className="title">{job.title}</h1>

                <div className="ratingIconss">
                  <BsStarFill className="starIcon" />
                  <p className="rating">{job.rating}</p>
                </div>
              </div>
            </div>

            <h1 className="desc-heading">Description</h1>
            <p className="jobDescription">{job.jobDescription}</p>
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
          </li>
        ))}
      </ul>
    </>
  )
}
export default SimilerJobs

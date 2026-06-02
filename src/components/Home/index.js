import {Link} from 'react-router-dom'
import './index.css'
import Header from '../Header'
const Home = () => {
  return (
    <>
      <Header />
      <div className="homeBg">
        <div className="jobDetails">
          <h1>Find The Job That Fits Your Life</h1>
          <p>
            Millions of people are searching for jobs, salary information,
            company reviews. Find the job that fits your abilities and
            potential.
          </p>
          <Link to="/jobs">
            <button className="findJobs">Find Jobs</button>
          </Link>
        </div>
      </div>
    </>
  )
}
export default Home

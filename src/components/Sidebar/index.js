import Profile from '../Profile'
import './index.css'

const Sidebar = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    onChangeEmploymentType,
    onChangeSalaryType,
  } = props

  return (
    <div className="sidebar">
      <Profile />
      <hr className="divider" />

      <h3 className="filter-heading">Type of Employment</h3>

      <ul className="filter-list">
        {employmentTypesList.map(item => (
          <li key={item.employmentTypeId} className="filter-item">
            <input
              type="checkbox"
              id={item.employmentTypeId}
              onChange={() => onChangeEmploymentType(item.employmentTypeId)}
            />
            <label htmlFor={item.employmentTypeId}>{item.label}</label>
          </li>
        ))}
      </ul>

      <hr className="divider" />

      <h3 className="filter-heading">Salary Range</h3>

      <ul className="filter-list">
        {salaryRangesList.map(item => (
          <li key={item.salaryRangeId} className="filter-item">
            <input
              type="radio"
              name="salary"
              id={item.salaryRangeId}
              onChange={() => onChangeSalaryType(item.salaryRangeId)}
            />
            <label htmlFor={item.salaryRangeId}>{item.label}</label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Sidebar

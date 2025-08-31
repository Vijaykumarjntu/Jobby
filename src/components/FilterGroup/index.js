import {useState} from 'react'

const FilterGroup = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    onChangeSalary,
    selectedSalary,
    onChangeCategory,
    selectedCategory,
    search,
    onChangeSearch,
  } = props

  const [searchInput, setSearchInput] = useState(search)

  const handleSearchInputChange = e => {
    setSearchInput(e.target.value)
  }

  const handleSearchClick = () => {
    onChangeSearch(searchInput)
  }

  console.log(employmentTypesList)
  console.log(salaryRangesList)
  console.log(props)
  const cc = x => {
    onChangeCategory(x)
  }

  const cs = x => {
    onChangeSalary(x)
  }

  return (
    <>
      <h1>Type of Employment</h1>
      <ul>
        {employmentTypesList.map(x => (
          <li key={x.label}>
            <input
              type="checkbox"
              id={`types ${x.employmentTypeId}`}
              checked={selectedCategory.includes(x.employmentTypeId)}
              onChange={() => {
                cc(x.employmentTypeId)
              }}
            />
            <label htmlFor={`types ${x.employmentTypeId}`}>{x.label}</label>
          </li>
        ))}
      </ul>
      <h1>Salary Range</h1>
      <ul>
        {salaryRangesList.map(x => (
          <li key={x.salaryRangeId}>
            <input
              type="radio"
              id={`salary ${x.salaryRangeId}`}
              name="salary"
              checked={selectedSalary === x.salaryRangeId}
              onChange={() => {
                cs(x.salaryRangeId)
              }}
            />
            <label htmlFor={`salary ${x.salaryRangeId}`}>{x.label}</label>
          </li>
        ))}
      </ul>
      <div>
        <input
          type="search"
          value={searchInput}
          onChange={handleSearchInputChange}
        />
        <button data-testid="searchButton" onClick={handleSearchClick}>
          search
        </button>
      </div>
    </>
  )
}
export default FilterGroup

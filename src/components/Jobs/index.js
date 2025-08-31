import {Component} from 'react'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import FilterGroup from '../FilterGroup'

import JobCard from '../JobCard'

import Header from '../Header'

class Jobs extends Component {
  state = {
    isLoadingProfile: true,
    isLoadingJobs: true,
    jobs: [],
    profile: {name: '', shortBio: '', profileImageUrl: ''},
    search: '',
    salary: '',
    category: [],
  }

  componentDidMount = () => {
    console.log('component mount working')
    this.getProfile()
    this.getJobs()
  }

  onChangeSearch = x => {
    this.setState({search: x}, this.getJobs)
  }

  onChangeSalary = x => {
    console.log(`change sal working ${x}`)
    this.setState({salary: x}, this.getJobs)
  }

  onChangeCategory = x => {
    const {category} = this.state
    console.log(`change cat working ${x}`)
    if (!category.includes(x)) {
      this.setState(
        prevState => ({category: [...prevState.category, x]}),
        this.getJobs,
      )
    }
  }

  getJobs = async () => {
    // const fakeUrl = 'https://apis.ccbp.in/jobs'
    const {search, salary, category} = this.state
    const combinedCat = category.join(',')
    const jobsApiUrl = `https://apis.ccbp.in/jobs?employment_type=${combinedCat}&minimum_package=${salary}&search=${search}`
    const token = Cookies.get('jwt_token')
    const options = {method: 'GET', headers: {Authorization: `Bearer ${token}`}}
    try {
      const res = await fetch(jobsApiUrl, options)
      const data = await res.json()
      const jobs = data.jobs.map(x => ({
        companyLogoUrl: x.company_logo_url,
        employmentType: x.employment_type,
        id: x.id,
        jobDescription: x.job_description,
        location: x.location,
        packagePerAnnum: x.package_per_annum,
        rating: x.rating,
        title: x.title,
      }))
      console.log('this is data')
      console.log(data)
      console.log(jobs)
      this.setState({jobs, isLoadingJobs: false})
    } catch {
      this.setState({isLoadingJobs: false, isJobsError: true})
    }
  }

  getProfile = async () => {
    const profileApiUrl = 'https://apis.ccbp.in/profile'
    const token = Cookies.get('jwt_token')
    const options = {method: 'GET', headers: {Authorization: `Bearer ${token}`}}
    try {
      const res = await fetch(profileApiUrl, options)
      const data = await res.json()
      const profile = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({profile, isLoadingProfile: false})
      console.log(data)
    } catch {
      this.setState({isProfileError: true, isLoadingProfile: false})
    }
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="TailSpin" width={50} height={50} />
    </div>
  )

  renderJobs = () => {
    const {jobs} = this.state
    const isEmpty = jobs.length === 0
    return isEmpty ? (
      <>
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
        />
      </>
    ) : (
      <ul>
        {jobs.map(x => (
          <JobCard key={x.id} details={x} />
        ))}
      </ul>
    )
  }

  render() {
    const {employmentTypesList, salaryRangesList} = this.props
    const {
      profile,
      isLoadingJobs,
      isJobsError,
      isProfileError,
      isLoadingProfile,
      search,
      salary,
      category,
    } = this.state
    const {name, shortBio, profileImageUrl} = profile
    console.log('inside jobs')
    console.log(this.props)
    return (
      <>
        <Header />
        {isLoadingProfile ? (
          this.renderLoading()
        ) : isProfileError ? (
          <button onClick={this.getProfile}>Retry</button>
        ) : (
          <>
            <img src={profileImageUrl} alt="profile" />
            <h1>{name}</h1>
            <p>{shortBio}</p>
            <h1>Type of Employment</h1>
          </>
        )}
        {isLoadingJobs ? (
          this.renderLoading()
        ) : isJobsError ? (
          <>
            <img
              src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
              alt="failure view"
            />
            <h1>Oops! Something Went Wrong</h1>
            <p>We cannot seem to find the page you are looking for</p>
            <button onClick={this.getJobs}>Retry</button>
          </>
        ) : (
          this.renderJobs()
        )}
        <FilterGroup
          employmentTypesList={employmentTypesList}
          salaryRangesList={salaryRangesList}
          onChangeCategory={this.onChangeCategory}
          onChangeSalary={this.onChangeSalary}
          onChangeSearch={this.onChangeSearch}
          selectedSearch={search}
          selectedSalary={salary}
          selectedCategory={category}
        />
      </>
    )
  }
}
export default Jobs

import {Component} from 'react'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import SimilarCard from '../SimilarCard'

import Header from '../Header'

class JobItemDetails extends Component {
  state = {
    isLoading: true,
    isError: false,
    job: '',
    skills: '',
    life: '',
    similar: [],
  }

  componentDidMount = () => {
    console.log('component mount working')
    this.getJob()
  }

  renderErrorPage = () => (
    <>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button onClick={this.getJob}>Retry</button>
    </>
  )

  getJob = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const fakeUrl = `https://apis.ccbp.in/jobs/${id}`
    const token = Cookies.get('jwt_token')
    const options = {method: 'GET', headers: {Authorization: `Bearer ${token}`}}
    try {
      const res = await fetch(fakeUrl, options)
      const data = await res.json()
      const jobs = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        id: data.job_details.id,
        jobDescription: data.job_details.job_description,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
      }

      const skills = data.job_details.skills.map(x => ({
        imageUrl: x.image_url,
        name: x.name,
      }))

      const lifeAtCompany = {
        description: data.job_details.life_at_company.description,
        imageUrl: data.job_details.life_at_company.image_url,
      }

      const similar = data.similar_jobs.map(x => ({
        companyLogoUrl: x.company_logo_url,
        employmentType: x.employment_type,
        id: x.id,
        jobDescription: x.job_description,
        location: x.location,
        packagePerAnnum: x.package_per_annum,
        rating: x.rating,
        title: x.title,
      }))
      console.log(similar)

      console.log(data)
      this.setState({
        job: jobs,
        skills,
        life: lifeAtCompany,
        isLoading: false,
        similar,
      })
    } catch {
      this.setState({isLoading: false, isError: true})
    }
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="TailSpin" width={50} height={50} />
    </div>
  )

  renderJob = () => {
    const {job, skills, life} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      jobDescription,
      location,
      rating,
      packagePerAnnum,
      employmentType,
    } = job
    const {description, imageUrl} = life
    return (
      <>
        <img src={companyLogoUrl} alt="job details company logo" />
        <a href={companyWebsiteUrl}>Visit</a>
        <p>{jobDescription}</p>
        <p>{location}</p>
        <p>{rating}</p>
        <p>{packagePerAnnum}</p>
        <p>{employmentType}</p>
        <img src={imageUrl} alt="life at company" />
        <h1>{description}</h1>
        <p>{description}</p>
        <h1>Skills</h1>
        <ul>
          {skills.map(x => (
            <li key={x.name}>
              <img src={x.imageUrl} alt={x.name} />
              <p>{x.name}</p>
            </li>
          ))}
        </ul>
      </>
    )
  }

  renderSimilar = () => {
    const {similar} = this.state
    return (
      <ul>
        {similar.map(x => (
          <SimilarCard key={x.id} details={x} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading, isError} = this.state
    return (
      <>
        <Header />
        {isLoading
          ? this.renderLoading()
          : isError
          ? this.renderErrorPage()
          : this.renderJob()}
        <h1>Similar Jobs</h1>
        {!isLoading && !isError && this.renderSimilar()}
      </>
    )
  }
}

export default JobItemDetails

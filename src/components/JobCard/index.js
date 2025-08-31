import {Link} from 'react-router-dom'

const JobCard = props => {
  const {details} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = details

  return (
    <li>
      <Link to={`/jobs/${id}`}>
        <img src={companyLogoUrl} alt="company logo" />
        <h1>{title}</h1>
        <h1>{jobDescription}</h1>
        <p>{jobDescription}</p>
        <p>{employmentType}</p>
        <p>{location}</p>
        <p>{packagePerAnnum}</p>
        <p>{rating}</p>
      </Link>
    </li>
  )
}

export default JobCard

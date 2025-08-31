const SimilarCard = props => {
  const {details} = props
  const {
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
      <img src={companyLogoUrl} alt="company logo" />
      <h1>{title}</h1>
      <p>{jobDescription}</p>
      <p>{employmentType}</p>
      <p>{location}</p>
      <p>{packagePerAnnum}</p>
      <p>{rating}</p>
    </li>
  )
}

export default SimilarCard

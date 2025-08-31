import {Link} from 'react-router-dom'

import Header from '../Header'

const Home = () => (
  <>
    <Header />
    <div>
      <div>
        <h1>Find The Job That Fits Your Life</h1>
        <p>Millions of people are searching for jobs</p>
        <button>
          <Link to="/jobs">Find Jobs</Link>
        </button>
      </div>
    </div>
  </>
)

export default Home

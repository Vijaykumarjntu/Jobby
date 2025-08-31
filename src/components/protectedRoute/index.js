import {Route, Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

const ProtectedRoute = ({component: Component, render, ...rest}) => {
  const token = Cookies.get('jwt_token')

  if (token === undefined) {
    return <Redirect to="/login" />
  }

  return (
    <Route
      {...rest}
      render={props => (render ? render(props) : <Component {...props} />)}
    />
  )
}

export default ProtectedRoute

import {Component} from 'react'

import Cookies from 'js-cookie'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showError: '',
    isError: false,
    errorMsg: '',
  }

  onChangeUsername = e => {
    e.preventDefault()
    this.setState({username: e.target.value})
  }

  onChangePassword = e => {
    e.preventDefault()
    this.setState({password: e.target.value})
  }

  submitForm = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify({username, password}),
    }
    try {
      const res = await fetch(url, options)
      const data = await res.json()
      if (res.ok) {
        Cookies.set('jwt_token', data.jwt_token, {expires: 3})
        const {history} = this.props
        history.replace('/')
      } else {
        this.setState({isError: true, errorMsg: data.error_msg})
      }
      console.log(res)
      console.log(data)
    } catch (e) {
      console.log(e)
      this.setState({isError: true, errorMsg: 'something went wrong'})
    }
  }

  render() {
    const {username, password, isError, errorMsg} = this.state
    return (
      <>
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
        />
        <form onSubmit={this.submitForm}>
          <input
            type="text"
            id="username"
            placeholder="username"
            value={username}
            onChange={this.onChangeUsername}
          />
          <label htmlFor="username">Username</label>
          <br />

          <input
            type="password"
            id="password"
            placeholder="password"
            value={password}
            onChange={this.onChangePassword}
          />
          <label htmlFor="password">Password</label>
          <br />
          <button type="submit">Login</button>
        </form>
        {isError && <p>{errorMsg}</p>}
      </>
    )
  }
}

export default Login

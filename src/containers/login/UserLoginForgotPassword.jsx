/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import {connect} from 'react-redux';

import hashHistory from '../../hashHistory';
import {PostUserForgotPassword} from '../../actions/LoginActions';
import {UserForgotPasswordComponent} from '../../components/login/index';

class UserForgotPassword extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      usrID: '',
      errMsg: ''
    };
  }

  setUserId = (event) => this.setState({usrID: event.target.value, errMsg: ''});

  loginSubmit = (event) => {
    const {usrID} = this.state;
    if(!usrID) {
      this.setState({errMsg: 'Email is required'});
    } else {
      const reqPayload = {usrID};
      this.props.PostUserForgotPassword(reqPayload, (resObj) => {
        if(resObj.status === '201') {
          hashHistory.push('/otp/verification');
        } else {
          this.setState({errMsg: 'Login Failed'});
        }
      });
    }
    event.preventDefault();
  }
  
  render() {
    return <UserForgotPasswordComponent state={this.state}
      setUserId={this.setUserId}
      loginSubmit={this.loginSubmit}
    />;
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostUserForgotPassword: (body, cb) => dispatch(PostUserForgotPassword(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(UserForgotPassword);

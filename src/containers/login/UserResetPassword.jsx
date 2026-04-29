/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import {connect} from 'react-redux';
import localForage from '../../hooks/localForage';
import hashHistory from '../../hashHistory';

import {PostUserResetPassword} from '../../actions/LoginActions';
import {UserResetPasswordComponent} from '../../components/login/index';

class UserResetPassword extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      password: '',
      cpassword: '',
      showPswd: false,
      showCPswd: false,
      errMsg: '',
      resId: ''
    };
  }

  componentDidMount = async () => {
    const resId = await localForage.getItem('resId');
    this.setState({resId: resId.value});
  }

  setPassword = (event) => this.setState({password: event.target.value, errMsg: ''});
  setCPassword = (event) => this.setState({cpassword: event.target.value, errMsg: ''});
  handleShowPassword = () => this.setState({showPswd: !this.state.showPswd});
  handleShowCPassword = () => this.setState({showCPswd: !this.state.showCPswd});


  loginSubmit = async (event) => {
    const {password, cpassword, resId} = this.state;
    if(!password) {
      this.setState({errMsg: 'New Password is required'});
    } else if(password.length <= 4 ) {
      this.setState({errMsg: 'Password should contain minimum 5 characters '});
    } else if(!cpassword) {
      this.setState({errMsg: 'Confirm Password is required'});
    } else if(password != cpassword) {
      this.setState({errMsg: 'New Password & Confirm Password should be same'});
    } else {
      const reqPayload = {password, resId};
      this.props.PostUserResetPassword(reqPayload, async (resObj) => {
        if(resObj.status === '200') {
          await localForage.removeItem('resId');
          hashHistory.push('/');
        } else {
          this.setState({errMsg: 'Login Failed'});
        }
      });
    }
    event.preventDefault();
  }
  
  render() {
    return <UserResetPasswordComponent state={this.state}
      setCPassword={this.setCPassword}
      setPassword={this.setPassword}
      handleShowPassword={this.handleShowPassword}
      handleShowCPassword={this.handleShowCPassword}
      loginSubmit={this.loginSubmit}
    />;
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostUserResetPassword: (body, cb) => dispatch(PostUserResetPassword(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(UserResetPassword);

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
import {PostUserOtpVerification} from '../../actions/LoginActions';
import {UserLoginOtpVerificationComponent} from '../../components/login/index';

class UserLoginOtpVerification extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      otp: '',
      errMsg: ''
    };
  }

  setUserId = (event) => this.setState({otp: event.target.value, errMsg: ''});

  loginSubmit = async (event) => {
    const {otp} = this.state;
    if(!otp) {
      this.setState({errMsg: 'Otp is required'});
    } else {
      const reqPayload = {otp};
      this.props.PostUserOtpVerification(reqPayload, async (resObj) => {
        if(resObj.status === '202') {
          await localForage.setItem('resId', resObj.resData.resId);
          hashHistory.push('/reset/password');
        } else {
          this.setState({errMsg: 'Otp verification Failed'});
        }
      });
    }
    event.preventDefault();
  }
  
  render() {
    return <UserLoginOtpVerificationComponent state={this.state}
      setUserId={this.setUserId}
      loginSubmit={this.loginSubmit}
    />;
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostUserOtpVerification: (body, cb) => dispatch(PostUserOtpVerification(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(UserLoginOtpVerification);

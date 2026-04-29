/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import {connect} from 'react-redux';

import hashHistory from '../../hashHistory';
import localForage from '../../hooks/localForage';

import {PostUserLogin} from '../../actions/LoginActions';
import {UserLoginComponent} from '../../components/login/index';

class UserLogin extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      usrID: '', password: '',
      showPswd: false,
      errMsg: ''
    };
  }

  // async componentDidMount() {
  //   const atObj = await localForage.getItem('accesstoken');
  //   const accesstoken = atObj.value;
  //   const userObj = await localForage.getItem('userInfo');
  //   const userData = userObj.value;
  //   if(accesstoken && userData && userData.userId) {
  //     hashHistory.push('/home');
  //   }
  // }

  setUserId = (event) => this.setState({usrID: event.target.value, errMsg: ''});
  setPassword = (event) => this.setState({password: event.target.value, errMsg: ''});
  handleShowPassword = () => this.setState({showPswd: !this.state.showPswd});

  loginSubmit = async (event) => {
    const {usrID, password} = this.state;
    if(!usrID) {
      this.setState({errMsg: 'User ID / Email is required'});
    } else if(!password) {
      this.setState({errMsg: 'Password is required'});
    } else if(password.length < 4) {
      this.setState({errMsg: 'Password should contain minimum 4 characters'});
    } else {
      const reqPayload = {usrID, password};
      this.props.PostUserLogin(reqPayload, async (resObj) => {
        if(resObj.status === '200') {
          await localForage.setItem('userInfo', resObj.resData.result);
          hashHistory.push('/home');
        } else if(resObj.status === '100') {
          this.setState({errMsg: resObj.resData.message});
        } else if(resObj.status === '150') {
          this.setState({errMsg: resObj.resData.message});
        } else if(resObj.status === '151') {
          this.setState({errMsg: resObj.resData.message});
        } else if(resObj.status === '152') {
          this.setState({errMsg: resObj.resData.message});
        } else {
          this.setState({errMsg: 'Login Failed'});
        }
      });
    }
    event.preventDefault();
  }
  
  render() {
    return <UserLoginComponent state={this.state}
      setUserId={this.setUserId}
      setPassword={this.setPassword}
      handleShowPassword={this.handleShowPassword}
      loginSubmit={this.loginSubmit}
    />;
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostUserLogin: (body, cb) => dispatch(PostUserLogin(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(UserLogin);

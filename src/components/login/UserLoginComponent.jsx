/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import hashHistory from '../../hashHistory';

import './login.css';

class UserLoginComponent extends React.Component {
  render() {
    const {usrID, password, showPswd, errMsg} = this.props.state;
    const {setUserId, setPassword, handleShowPassword, loginSubmit} = this.props;
    return (
      <div className='main d-flex justify-content-center w-100'>
        <main className='content d-flex p-0'>
          <div className='container d-flex flex-column'>
            <div className='row h-100'>
              <div className='col-sm-10 col-md-8 col-lg-6 mx-auto d-table h-100'>
                <div className='d-table-cell align-middle'>
                  <div className='text-center mt-4'>
                    <h1 className='h2'>Welcome to Ubrban Sattva</h1>
                    <p className='lead'>
                      Sign in to your account to continue
                    </p>
                  </div>

                  <div className='card'>
                    <div className='card-body'>
                      <div className='m-sm-4'>
                        <form>
                          <div className='form-group mb-3'>
                            <label className='form-label' htmlFor='userid'>User ID / Email</label>
                            <input className='form-control form-control-lg' id='userid' type='text' value={usrID} onChange={setUserId} placeholder='Enter User ID / Email' />
                          </div>
                          <div className='form-group mb-3'>
                            <label className='form-label' htmlFor='password'>Password</label>
                            <input className='form-control form-control-lg' id='password' type={!showPswd ? 'password' : 'text'} value={password} onChange={setPassword} maxLength={20} placeholder='Enter Password' />
                            <span className='show-icon'>
                              {!showPswd ? <i onClick={handleShowPassword} className='fa fa-eye-slash' ></i> : <i onClick={handleShowPassword} className='fa fa-eye' ></i>}
                            </span>
                            <small>
                              <a  onClick={() => hashHistory.push('/forgot/password')}>Forgot Password?</a>
                            </small>
                          </div>
                          <div className='text-center'>
                            {errMsg && <div className='mb-2'>
                              <label className='text-danger' htmlFor=''>{errMsg}</label>
                            </div>}
                            <button type='submit' className='btn btn-lg btn-primary' onClick={loginSubmit}>Sign in</button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }
}

export default UserLoginComponent;

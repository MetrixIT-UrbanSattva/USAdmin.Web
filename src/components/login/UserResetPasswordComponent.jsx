/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import './login.css';

class UserResetPasswordComponent extends React.Component {
  render() {
    const { password, cPassword, showPswd, showCPswd, errMsg } = this.props.state;
    const { setPassword, setCPassword, handleShowPassword, handleShowCPassword, loginSubmit } = this.props;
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
                            <label className='form-label' htmlFor='password'>New Password</label>
                            <input className='form-control form-control-lg' id='password' type={!showPswd ? 'password' : 'text'} value={password} onChange={setPassword} maxLength={20} placeholder='Enter New Password' />
                            <span className='show-icon'>
                              {!showPswd ? <i onClick={handleShowPassword} className='fa fa-eye-slash' ></i> : <i onClick={handleShowPassword} className='fa fa-eye' ></i>}
                            </span>
                          </div>
                          <div className='form-group mb-3'>
                            <label className='form-label' htmlFor='password'>Confirm Password</label>
                            <input className='form-control form-control-lg' id='password' type={!showCPswd ? 'password' : 'text'} value={cPassword} onChange={setCPassword} maxLength={20} placeholder='Enter Confirm Password' />
                            <span className='show-icon'>
                              {!showCPswd ? <i onClick={handleShowCPassword} className='fa fa-eye-slash' ></i> : <i onClick={handleShowCPassword} className='fa fa-eye' ></i>}
                            </span>
                          </div>
                          <div className='text-center'>
                            {errMsg && <div className='mb-2'>
                              <label className='text-danger' htmlFor=''>{errMsg}</label>
                            </div>}
                            <button type='submit' className='btn btn-lg btn-primary' onClick={loginSubmit}>Reset Password</button>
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

export default UserResetPasswordComponent;

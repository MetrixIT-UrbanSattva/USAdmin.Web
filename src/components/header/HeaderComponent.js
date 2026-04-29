/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import classnames from 'classnames';
import hashHistory from '../../hashHistory';

import profileImg from '../../assets/img/avatars/avatar.jpg'
import avtarFive from '../../assets/img/avatars/avatar-5.jpg';

class HeaderComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      enableDrawer: false,
      isOpenProfileMenu: false,
      isOpenNotifyDropdown: false
    }
  }
  handleProfileMenu = () => {
    this.setState({
      isOpenProfileMenu: !this.state.isOpenProfileMenu
    })
  }
  handleOpenNotificationdropdown = () => {
    this.setState({
      isOpenNotifyDropdown: !this.state.isOpenNotifyDropdown
    })
  }

  render() {
    return (
      <>
        <nav className='navbar navbar-expand navbar-light navbar-bg'>
          <a className='sidebar-toggle' onClick={this.props.handleOpenDrawer}>
            <i className='hamburger align-self-center'></i>
          </a>


          <div className='navbar-collapse collapse'>
            <ul className='navbar-nav navbar-align'>
              <li className='nav-item dropdown'>
                <a onClick={this.handleOpenNotificationdropdown} className='nav-icon dropdown-toggle'  id='messagesDropdown' >
                  <div className='position-relative'>
                    {/* <i className='align-middle' data-feather='message-circle'></i> */}
                    <i className='fa fa-comment'></i>
                    <span className='indicator'>4</span>
                  </div>
                </a>
                <div className={classnames('dropdown-menu dropdown-menu-lg dropdown-menu-end py-0', {'show': this.state.isOpenNotifyDropdown})}  aria-labelledby='messagesDropdown'>
                  <div className='dropdown-menu-header'>
                    <div className='position-relative'>
                      4 New Messages
                    </div>
                  </div>
                  <div className='list-group'>
                    <a  className='list-group-item'>
                      <div className='row g-0 align-items-center'>
                        <div className='col-2'>
                          <img src={avtarFive} className='avatar img-fluid rounded-circle' alt='Ashley Briggs' />
                        </div>
                        <div className='col-10 ps-2'>
                          <div className='text-dark'>Ashley Briggs</div>
                          <div className='text-muted small mt-1'>Nam pretium turpis et arcu. Duis arcu tortor.</div>
                          <div className='text-muted small mt-1'>15m ago</div>
                        </div>
                      </div>
                    </a>
                    <a  className='list-group-item'>
                      <div className='row g-0 align-items-center'>
                        <div className='col-2'>
                          <img src={avtarFive} className='avatar img-fluid rounded-circle' alt='Carl Jenkins' />
                        </div>
                        <div className='col-10 ps-2'>
                          <div className='text-dark'>Carl Jenkins</div>
                          <div className='text-muted small mt-1'>Curabitur ligula sapien euismod vitae.</div>
                          <div className='text-muted small mt-1'>2h ago</div>
                        </div>
                      </div>
                    </a>
                    <a  className='list-group-item'>
                      <div className='row g-0 align-items-center'>
                        <div className='col-2'>
                          <img src={avtarFive} className='avatar img-fluid rounded-circle' alt='Stacie Hall' />
                        </div>
                        <div className='col-10 ps-2'>
                          <div className='text-dark'>Stacie Hall</div>
                          <div className='text-muted small mt-1'>Pellentesque auctor neque nec urna.</div>
                          <div className='text-muted small mt-1'>4h ago</div>
                        </div>
                      </div>
                    </a>
                    <a  className='list-group-item'>
                      <div className='row g-0 align-items-center'>
                        <div className='col-2'>
                          <img src={avtarFive} className='avatar img-fluid rounded-circle' alt='Bertha Martin' />
                        </div>
                        <div className='col-10 ps-2'>
                          <div className='text-dark'>Bertha Martin</div>
                          <div className='text-muted small mt-1'>Aenean tellus metus, bibendum sed, posuere ac, mattis non.</div>
                          <div className='text-muted small mt-1'>5h ago</div>
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className='dropdown-menu-footer'>
                    <a  className='text-muted'>Show all messages</a>
                  </div>
                </div>
              </li>
              <li className='nav-item dropdown'>
                <a className='nav-icon dropdown-toggle'  id='alertsDropdown' data-bs-toggle='dropdown'>
                  <div className='position-relative'>
                    <i className='fa fa-bell' ></i>
                  </div>
                </a>
                <div className='dropdown-menu dropdown-menu-lg dropdown-menu-end py-0' aria-labelledby='alertsDropdown'>
                  <div className='dropdown-menu-header'>
                    4 New Notifications
                  </div>
                  <div className='list-group'>
                    <a  className='list-group-item'>
                      <div className='row g-0 align-items-center'>
                        <div className='col-2'>
                          <i className='text-danger' data-feather='alert-circle'></i>
                        </div>
                        <div className='col-10'>
                          <div className='text-dark'>Update completed</div>
                          <div className='text-muted small mt-1'>Restart server 12 to complete the update.</div>
                          <div className='text-muted small mt-1'>2h ago</div>
                        </div>
                      </div>
                    </a>
                    <a  className='list-group-item'>
                      <div className='row g-0 align-items-center'>
                        <div className='col-2'>
                          <i className='text-warning' data-feather='bell'></i>
                        </div>
                        <div className='col-10'>
                          <div className='text-dark'>Lorem ipsum</div>
                          <div className='text-muted small mt-1'>Aliquam ex eros, imperdiet vulputate hendrerit et.</div>
                          <div className='text-muted small mt-1'>6h ago</div>
                        </div>
                      </div>
                    </a>
                    <a  className='list-group-item'>
                      <div className='row g-0 align-items-center'>
                        <div className='col-2'>
                          <i className='text-primary' data-feather='home'></i>
                        </div>
                        <div className='col-10'>
                          <div className='text-dark'>Login from 192.186.1.1</div>
                          <div className='text-muted small mt-1'>8h ago</div>
                        </div>
                      </div>
                    </a>
                    <a  className='list-group-item'>
                      <div className='row g-0 align-items-center'>
                        <div className='col-2'>
                          <i className='text-success' data-feather='user-plus'></i>
                        </div>
                        <div className='col-10'>
                          <div className='text-dark'>New connection</div>
                          <div className='text-muted small mt-1'>Anna accepted your request.</div>
                          <div className='text-muted small mt-1'>12h ago</div>
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className='dropdown-menu-footer'>
                    <a  className='text-muted'>Show all notifications</a>
                  </div>
                </div>
              </li>
              <li className='nav-item dropdown'>
                <a className='nav-icon dropdown-toggle d-inline-block '  data-bs-toggle='dropdown'>
                  <i className='align-middle' data-feather='settings'></i>
                </a>

                <a onClick={this.handleProfileMenu}  className='nav-link dropdown-toggle d-sm-inline-block'>
                  <img src={profileImg} className='avatar img-fluid rounded-circle me-1' alt='Chris Wood' /> <span className='text-dark'>Chris Wood</span>
                </a>
                <div className={classnames('dropdown-menu dropdown-menu-end', {'show': this.state.isOpenProfileMenu})}>
                  <a className='dropdown-item' onClick={() => hashHistory.push('/profile-settings')}><i className='align-middle me-1' data-feather='user'></i> Profile</a>
                  <a className='dropdown-item'><i className='align-middle me-1' data-feather='pie-chart'></i> Analytics</a>
                  <div className='dropdown-divider'></div>
                  <a className='dropdown-item' >Settings & Privacy</a>
                  <a className='dropdown-item' >Help</a>
                  <a className='dropdown-item' href='/'>Sign out</a>
                </div>
              </li>
            </ul>
          </div>
        </nav>
      </>
    );
  }
}

export default HeaderComponent;

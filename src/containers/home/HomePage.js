/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';

// import hashHistory from '../../hashHistory';

import HeaderComponent from '../../components/header/HeaderComponent';
import { SidebarComponent } from '../../components/sidebar';
import FooterComponent from '../../components/footer/FooterComponent';

import supportImg from '../../assets/img/illustrations/customer-support.png';
import avtarFive from '../../assets/img/avatars/avatar-5.jpg'

class HomePage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      enableDrawer: false
    };
  }
  handleOpenDrawer = () => {
    this.setState({enableDrawer: !this.state.enableDrawer});
  }
  render() {
    return (
      <div className='wrapper'>
        {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>

              <div className='row mb-2 mb-xl-3'>
                <div className='col-auto d-none d-sm-block'>
                  <h3>Dashboard</h3>
                </div>

                <div className='col-auto ms-auto text-end mt-n1'>

                  <div className='dropdown me-2 d-inline-block'>
                    <a className='btn btn-light bg-white shadow-sm dropdown-toggle' href='#' data-bs-toggle='dropdown' data-bs-display='static'>
                      <i className='align-middle mt-n1' data-feather='calendar'></i> Today
                    </a>

                    <div className='dropdown-menu dropdown-menu-end'>
                      <h6 className='dropdown-header'>Settings</h6>
                      <a className='dropdown-item' href='#'>Action</a>
                      <a className='dropdown-item' href='#'>Another action</a>
                      <a className='dropdown-item' href='#'>Something else here</a>
                      <div className='dropdown-divider'></div>
                      <a className='dropdown-item' href='#'>Separated link</a>
                    </div>
                  </div>

                  <button className='btn btn-primary shadow-sm me-2'>
                    {/* <i className='align-middle' data-feather='filter'>&nbsp;</i> */}
                    <i className='fa fa-filter'></i>

                  </button>
                  <button className='btn btn-primary shadow-sm'>
                    <i className='fa fa-refresh'></i>
                  </button>
                </div>
              </div>
              <div className='row'>
                <div className='col-12 col-sm-6 col-xxl-3 d-flex'>
                  <div className='card illustration flex-fill'>
                    <div className='card-body p-0 d-flex flex-fill'>
                      <div className='row g-0 w-100'>
                        <div className='col-6'>
                          <div className='illustration-text p-3 m-1'>
                            <h4 className='illustration-text'>Welcome Back, Chris!</h4>
                            <p className='mb-0'>AppStack Dashboard</p>
                          </div>
                        </div>
                        <div className='col-6 align-self-end text-end'>
                          <img src={supportImg} alt='Customer Support' className='img-fluid illustration-img' />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='col-12 col-sm-6 col-xxl-3 d-flex'>
                  <div className='card flex-fill'>
                    <div className='card-body py-4'>
                      <div className='d-flex align-items-start'>
                        <div className='flex-grow-1'>
                          <h3 className='mb-2'>$ 24.300</h3>
                          <p className='mb-2'>Total Earnings</p>
                          <div className='mb-0'>
                            <span className='badge badge-soft-success me-2'> +5.35% </span>
                            <span className='text-muted'>Since last week</span>
                          </div>
                        </div>
                        <div className='d-inline-block ms-3'>
                          <div className='stat'>
                            <i className='align-middle text-success' data-feather='dollar-sign'></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='col-12 col-sm-6 col-xxl-3 d-flex'>
                  <div className='card flex-fill'>
                    <div className='card-body py-4'>
                      <div className='d-flex align-items-start'>
                        <div className='flex-grow-1'>
                          <h3 className='mb-2'>43</h3>
                          <p className='mb-2'>Pending Orders</p>
                          <div className='mb-0'>
                            <span className='badge badge-soft-danger me-2'> -4.25% </span>
                            <span className='text-muted'>Since last week</span>
                          </div>
                        </div>
                        <div className='d-inline-block ms-3'>
                          <div className='stat'>
                            <i className='align-middle text-danger' data-feather='shopping-bag'></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='col-12 col-sm-6 col-xxl-3 d-flex'>
                  <div className='card flex-fill'>
                    <div className='card-body py-4'>
                      <div className='d-flex align-items-start'>
                        <div className='flex-grow-1'>
                          <h3 className='mb-2'>$ 18.700</h3>
                          <p className='mb-2'>Total Revenue</p>
                          <div className='mb-0'>
                            <span className='badge badge-soft-success me-2'> +8.65% </span>
                            <span className='text-muted'>Since last week</span>
                          </div>
                        </div>
                        <div className='d-inline-block ms-3'>
                          <div className='stat'>
                            <i className='align-middle text-info' data-feather='dollar-sign'></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className='row'>
                <div className='col-12 col-lg-8 d-flex'>
                  <div className='card flex-fill w-100'>
                    <div className='card-header'>
                      <div className='card-actions float-end'>
                        <div className='dropdown position-relative'>
                          <a href='#' data-bs-toggle='dropdown' data-bs-display='static'>
                            <i className='align-middle' data-feather='more-horizontal'></i>
                          </a>

                          <div className='dropdown-menu dropdown-menu-end'>
                            <a className='dropdown-item' href='#'>Action</a>
                            <a className='dropdown-item' href='#'>Another action</a>
                            <a className='dropdown-item' href='#'>Something else here</a>
                          </div>
                        </div>
                      </div>
                      <h5 className='card-title mb-0'>Sales / Revenue</h5>
                    </div>
                    <div className='card-body d-flex w-100'>
                      <div className='align-self-center chart chart-lg'>
                        <canvas id='chartjs-dashboard-bar'></canvas>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='col-12 col-lg-4 d-flex'>
                  <div className='card flex-fill w-100'>
                    <div className='card-header'>
                      <span className='badge bg-info float-end'>Today</span>
                      <h5 className='card-title mb-0'>Daily feed</h5>
                    </div>
                    <div className='card-body'>
                      <div className='d-flex align-items-start'>
                        <img src={avtarFive} width='36' height='36' className='rounded-circle me-2' alt='Ashley Briggs' />
                        <div className='flex-grow-1'>
                          <small className='float-end'>5m ago</small>
                          <strong>Ashley Briggs</strong> started following <strong>Stacie Hall</strong><br />
                          <small className='text-muted'>Today 7:51 pm</small><br />

                        </div>
                      </div>

                      <hr />
                      <div className='d-flex align-items-start'>
                        <img src={avtarFive} width='36' height='36' className='rounded-circle me-2' alt='Chris Wood' />
                        <div className='flex-grow-1'>
                          <small className='float-end'>30m ago</small>
                          <strong>Chris Wood</strong> posted something on <strong>Stacie Hall</strong>'s timeline<br />
                          <small className='text-muted'>Today 7:21 pm</small>

                          <div className='border text-sm text-muted p-2 mt-1'>
                            Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing...
                          </div>
                        </div>
                      </div>

                      <hr />
                      <div className='d-flex align-items-start'>
                        <img src={avtarFive} width='36' height='36' className='rounded-circle me-2' alt='Stacie Hall' />
                        <div className='flex-grow-1'>
                          <small className='float-end'>1h ago</small>
                          <strong>Stacie Hall</strong> posted a new blog<br />

                          <small className='text-muted'>Today 6:35 pm</small>
                        </div>
                      </div>

                      <hr />
                      <div className='d-grid'>
                        <a href='#' className='btn btn-primary'>Load more</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className='row'>
                <div className='col-12 col-lg-6 col-xl-4 d-flex'>
                  <div className='card flex-fill'>
                    <div className='card-header'>
                      <div className='card-actions float-end'>
                        <div className='dropdown position-relative'>
                          <a href='#' data-bs-toggle='dropdown' data-bs-display='static'>
                            <i className='align-middle' data-feather='more-horizontal'></i>
                          </a>

                          <div className='dropdown-menu dropdown-menu-end'>
                            <a className='dropdown-item' href='#'>Action</a>
                            <a className='dropdown-item' href='#'>Another action</a>
                            <a className='dropdown-item' href='#'>Something else here</a>
                          </div>
                        </div>
                      </div>
                      <h5 className='card-title mb-0'>Calendar</h5>
                    </div>
                    <div className='card-body d-flex'>
                      <div className='align-self-center w-100'>
                        <div className='chart'>
                          <div id='datetimepicker-dashboard'></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='col-12 col-xl-4 d-none d-xl-flex'>
                  <div className='card flex-fill w-100'>
                    <div className='card-header'>
                      <div className='card-actions float-end'>
                        <div className='dropdown position-relative'>
                          <a href='#' data-bs-toggle='dropdown' data-bs-display='static'>
                            <i className='align-middle' data-feather='more-horizontal'></i>
                          </a>

                          <div className='dropdown-menu dropdown-menu-end'>
                            <a className='dropdown-item' href='#'>Action</a>
                            <a className='dropdown-item' href='#'>Another action</a>
                            <a className='dropdown-item' href='#'>Something else here</a>
                          </div>
                        </div>
                      </div>
                      <h5 className='card-title mb-0'>Weekly sales</h5>
                    </div>
                    <div className='card-body d-flex'>
                      <div className='align-self-center w-100'>
                        <div className='py-3'>
                          <div className='chart chart-xs'>
                            <canvas id='chartjs-dashboard-pie'></canvas>
                          </div>
                        </div>

                        <table className='table mb-0'>
                          <thead>
                            <tr>
                              <th>Source</th>
                              <th className='text-end'>Revenue</th>
                              <th className='text-end'>Value</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td><i className='fa fa-square-full text-primary'></i> Direct</td>
                              <td className='text-end'>$ 2602</td>
                              <td className='text-end text-success'>+43%</td>
                            </tr>
                            <tr>
                              <td><i className='fa fa-square-full text-warning'></i> Affiliate</td>
                              <td className='text-end'>$ 1253</td>
                              <td className='text-end text-success'>+13%</td>
                            </tr>
                            <tr>
                              <td><i className='fa fa-square-full text-danger'></i> E-mail</td>
                              <td className='text-end'>$ 541</td>
                              <td className='text-end text-success'>+24%</td>
                            </tr>
                            <tr>
                              <td><i className='fa fa-square-full text-dark'></i> Other</td>
                              <td className='text-end'>$ 1465</td>
                              <td className='text-end text-success'>+11%</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='col-12 col-lg-6 col-xl-4 d-flex'>
                  <div className='card flex-fill w-100'>
                    <div className='card-header'>
                      <div className='card-actions float-end'>
                        <div className='dropdown position-relative'>
                          <a href='#' data-bs-toggle='dropdown' data-bs-display='static'>
                            <i className='align-middle' data-feather='more-horizontal'></i>
                          </a>

                          <div className='dropdown-menu dropdown-menu-end'>
                            <a className='dropdown-item' href='#'>Action</a>
                            <a className='dropdown-item' href='#'>Another action</a>
                            <a className='dropdown-item' href='#'>Something else here</a>
                          </div>
                        </div>
                      </div>
                      <h5 className='card-title mb-0'>Appointments</h5>
                    </div>
                    <div className='card-body'>
                      <ul className='timeline'>
                        <li className='timeline-item'>
                          <strong>Chat with Carl and Ashley</strong>
                          <span className='float-end text-muted text-sm'>30m ago</span>
                          <p>Nam pretium turpis et arcu. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum. Sed aliquam ultrices mauris...</p>
                        </li>
                        <li className='timeline-item'>
                          <strong>The big launch</strong>
                          <span className='float-end text-muted text-sm'>2h ago</span>
                          <p>Sed aliquam ultrices mauris. Integer ante arcu, accumsan a, consectetuer eget, posuere ut, mauris. Praesent adipiscing. Phasellus ullamcorper ipsum rutrum
                            nunc...</p>
                        </li>
                        <li className='timeline-item'>
                          <strong>Coffee break</strong>
                          <span className='float-end text-muted text-sm'>3h ago</span>
                          <p>Curabitur ligula sapien, tincidunt non, euismod vitae, posuere imperdiet, leo. Maecenas malesuada...</p>
                        </li>
                        <li className='timeline-item'>
                          <strong>Chat with team</strong>
                          <span className='float-end text-muted text-sm'>30m ago</span>
                          <p>Nam pretium turpis et arcu. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum...</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className='card flex-fill'>
                <div className='card-header'>
                  <div className='card-actions float-end'>
                    <div className='dropdown position-relative'>
                      <a href='#' data-bs-toggle='dropdown' data-bs-display='static'>
                        <i className='align-middle' data-feather='more-horizontal'></i>
                      </a>

                      <div className='dropdown-menu dropdown-menu-end'>
                        <a className='dropdown-item' href='#'>Action</a>
                        <a className='dropdown-item' href='#'>Another action</a>
                        <a className='dropdown-item' href='#'>Something else here</a>
                      </div>
                    </div>
                  </div>
                  <h5 className='card-title mb-0'>Latest Projects</h5>
                </div>
                <table id='datatables-dashboard-projects' className='table table-striped my-0'>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th className='d-none d-xl-table-cell'>Start Date</th>
                      <th className='d-none d-xl-table-cell'>End Date</th>
                      <th>Status</th>
                      <th className='d-none d-md-table-cell'>Assignee</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Project Apollo</td>
                      <td className='d-none d-xl-table-cell'>01/01/2022</td>
                      <td className='d-none d-xl-table-cell'>31/06/2022</td>
                      <td><span className='badge bg-success'>Done</span></td>
                      <td className='d-none d-md-table-cell'>Carl Jenkins</td>
                    </tr>
                    <tr>
                      <td>Project Fireball</td>
                      <td className='d-none d-xl-table-cell'>01/01/2022</td>
                      <td className='d-none d-xl-table-cell'>31/06/2022</td>
                      <td><span className='badge bg-danger'>Cancelled</span></td>
                      <td className='d-none d-md-table-cell'>Bertha Martin</td>
                    </tr>
                    <tr>
                      <td>Project Hades</td>
                      <td className='d-none d-xl-table-cell'>01/01/2022</td>
                      <td className='d-none d-xl-table-cell'>31/06/2022</td>
                      <td><span className='badge bg-success'>Done</span></td>
                      <td className='d-none d-md-table-cell'>Stacie Hall</td>
                    </tr>
                    <tr>
                      <td>Project Nitro</td>
                      <td className='d-none d-xl-table-cell'>01/01/2022</td>
                      <td className='d-none d-xl-table-cell'>31/06/2022</td>
                      <td><span className='badge bg-warning'>In progress</span></td>
                      <td className='d-none d-md-table-cell'>Carl Jenkins</td>
                    </tr>
                    <tr>
                      <td>Project Phoenix</td>
                      <td className='d-none d-xl-table-cell'>01/01/2022</td>
                      <td className='d-none d-xl-table-cell'>31/06/2022</td>
                      <td><span className='badge bg-success'>Done</span></td>
                      <td className='d-none d-md-table-cell'>Bertha Martin</td>
                    </tr>
                    <tr>
                      <td>Project X</td>
                      <td className='d-none d-xl-table-cell'>01/01/2022</td>
                      <td className='d-none d-xl-table-cell'>31/06/2022</td>
                      <td><span className='badge bg-success'>Done</span></td>
                      <td className='d-none d-md-table-cell'>Stacie Hall</td>
                    </tr>
                    <tr>
                      <td>Project Romeo</td>
                      <td className='d-none d-xl-table-cell'>01/01/2022</td>
                      <td className='d-none d-xl-table-cell'>31/06/2022</td>
                      <td><span className='badge bg-success'>Done</span></td>
                      <td className='d-none d-md-table-cell'>Ashley Briggs</td>
                    </tr>
                    <tr>
                      <td>Project Wombat</td>
                      <td className='d-none d-xl-table-cell'>01/01/2022</td>
                      <td className='d-none d-xl-table-cell'>31/06/2022</td>
                      <td><span className='badge bg-warning'>In progress</span></td>
                      <td className='d-none d-md-table-cell'>Bertha Martin</td>
                    </tr>
                    <tr>
                      <td>Project Zircon</td>
                      <td className='d-none d-xl-table-cell'>01/01/2022</td>
                      <td className='d-none d-xl-table-cell'>31/06/2022</td>
                      <td><span className='badge bg-danger'>Cancelled</span></td>
                      <td className='d-none d-md-table-cell'>Stacie Hall</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </main>
          <FooterComponent />
        </div>
      </div>
    );
  }

}

export default HomePage;

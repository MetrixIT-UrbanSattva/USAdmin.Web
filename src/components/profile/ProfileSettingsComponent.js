/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';
import FooterComponent from '../footer/FooterComponent';
import classnames from 'classnames';


import Nav from 'react-bootstrap/Nav';
import Tab from 'react-bootstrap/Tab';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';


import profileImg from '../../assets/img/avatars/avatar.jpg';
import unSplash from '../../assets/img/photos/unsplash-1.jpg'


class ProfileSettingsComponent extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpenNotifyDropdown: false,
            editProfileModal: false
        }

    }

    handleOpenNotificationdropdown = () => {
        this.setState({
            isOpenNotifyDropdown: !this.state.isOpenNotifyDropdown
        })
    }

    editProfile = () => {
        this.setState({ editProfileModal: true })
    }
    handleClose = () => {
        this.setState({ editProfileModal: false })
    }


    render() {
        return (
            <div className='wrapper'>
                <SidebarComponent />
                <div className='main'>
                    <HeaderComponent />
                    <main className='content'>
                        <div className='container-fluid p-0'>
                            <h1 className="h3 mb-3">Profile</h1>
                            <div className='row'>
                            <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                                        <div class="tab">
                                            <ul class="nav nav-tabs" role="tablist">
                                            <Nav variant="pills">
                                                <Nav.Item>
                                                    <Nav.Link eventKey="first">Account</Nav.Link>
                                                </Nav.Item>
                                                <Nav.Item>
                                                    <Nav.Link eventKey="second">Password</Nav.Link>
                                                </Nav.Item>
                                                <Nav.Item>
                                                    <Nav.Link eventKey="third">Address</Nav.Link>
                                                </Nav.Item>
                                            </Nav>
                                            </ul>
                                            <div>
                                            <Tab.Content>
                                            <Tab.Pane eventKey="first">
                                                <div>
                                                    <div className="card-header">
                                                        <div className="card-actions float-end">
                                                            <div className="dropdown position-relative">
                                                                <a onClick={this.handleOpenNotificationdropdown} data-bs-toggle="dropdown" data-bs-display="static">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="feather feather-more-horizontal align-middle"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
                                                                </a>

                                                                {/* <div className="dropdown-menu dropdown-menu-end"> */}
                                                                <div className={classnames('dropdown-menu dropdown-menu-end', { 'show': this.state.isOpenNotifyDropdown })} aria-labelledby='messagesDropdown'>
                                                                    <a className="dropdown-item" onClick={this.editProfile}>Edit Profile</a>
                                                                    {/* <a className="dropdown-item" href="#">Another action</a>
                                                                    <a className="dropdown-item" href="#">Something else here</a> */}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <h5 className="card-title mb-0">Profile info</h5>
                                                    </div>
                                                    <div className="card-body py-2">
                                                        
                                                    <div class="row g-0">
                                                                    <div class="col-sm-2 col-xl-12 col-xxl-2 text-center">
                                                                        <img src={profileImg} alt="Stacie Hall" className="img-fluid rounded-circle mb-2" width="150" height="150" />
                                                                    </div>
                                                                    <div class="col-sm-10 col-xl-12 col-xxl-10">
                                                                        <div className="my-3">
                                                                            <h5 className="card-title mb-0">Stacie Hall</h5>
                                                                            <div className="text-muted mb-2">Lead Developer</div>
                                                                            <strong>About me</strong>
                                                                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                        <table className="table my-2" >
                                                            <tbody>
                                                                <tr>
                                                                    <th>First Name</th>
                                                                    <td>Angelica Ramos</td>
                                                                </tr>
                                                                <tr>
                                                                    <th>Last Name</th>
                                                                    <td>The Wiz</td>
                                                                </tr>
                                                                <tr>
                                                                    <th>User ID</th>
                                                                    <td>0123445556</td>
                                                                </tr>
                                                                <tr>
                                                                    <th>Mobile Number</th>
                                                                    <td>+1234123123123</td>
                                                                </tr>
                                                                <tr>
                                                                    <th>Alternate Mobile Number</th>
                                                                    <td>+1234123123123</td>
                                                                </tr>
                                                                <tr>
                                                                    <th>Email</th>
                                                                    <td>angelica@ramos.com</td>
                                                                </tr>
                                                                <tr>
                                                                    <th>DOB</th>
                                                                    <td>20-08-1985</td>
                                                                </tr>
                                                                <tr>
                                                                    <th>Gender</th>
                                                                    <td>Male</td>
                                                                </tr>
                                                                <tr>
                                                                    <th>Address</th>
                                                                    <td>Trendz JR Plot No: 23 &24 Survey No: 31 to 36 1st Floor, Vittal Rao Nagar,<br /> Gafoornagar, Telangana 500081</td>
                                                                </tr>
                                                                <tr>
                                                                    <th>Status</th>
                                                                    <td><span className="badge bg-success">Active</span></td>
                                                                </tr>
                                                            </tbody>
                                                        </table>

                                                    </div>
                                                </div>


                                            </Tab.Pane>
                                            <Tab.Pane eventKey="second">
                                                <div>
                                                <div className="card-header">
                                                        <div className="card-actions float-end">
                                                            <div className="dropdown position-relative">
                                                                <a onClick={this.handleOpenNotificationdropdown} data-bs-toggle="dropdown" data-bs-display="static">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="feather feather-more-horizontal align-middle"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
                                                                </a>

                                                                {/* <div className="dropdown-menu dropdown-menu-end"> */}
                                                                <div className={classnames('dropdown-menu dropdown-menu-end', { 'show': this.state.isOpenNotifyDropdown })} aria-labelledby='messagesDropdown'>
                                                                    <a className="dropdown-item" onClick={this.editProfile}>Edit Profile</a>
                                                                    {/* <a className="dropdown-item" href="#">Another action</a>
                                                                    <a className="dropdown-item" href="#">Something else here</a> */}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <h5 className="card-title">Password</h5>
                                                    </div>
                                                    <div className="card-body py-3">

                                                        <form>
                                                            <div className="mb-3 col-md-6">
                                                                <label for="inputPasswordCurrent" className="form-label">Current password</label>
                                                                <input type="password" className="form-control" id="inputPasswordCurrent" />
                                                                <small><a href="#">Forgot your password?</a></small>
                                                            </div>
                                                            <div className="mb-3 col-md-6">
                                                                <label for="inputPasswordNew" className="form-label">New password</label>
                                                                <input type="password" className="form-control" id="inputPasswordNew" />
                                                            </div>
                                                            <div className="mb-3 col-md-6">
                                                                <label for="inputPasswordNew2" className="form-label">Verify password</label>
                                                                <input type="password" className="form-control" id="inputPasswordNew2" />
                                                            </div>
                                                            <button type="submit" className="btn btn-primary">Save changes</button>
                                                        </form>

                                                    </div>
                                                </div>
                                            </Tab.Pane>
                                            <Tab.Pane eventKey="third">
                                                <div>
                                                    <div className="card-header">
                                                        <div className="card-actions float-end">
                                                            <div className="dropdown position-relative">
                                                                <a href="#" data-bs-toggle="dropdown" data-bs-display="static">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="feather feather-more-horizontal align-middle"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
                                                                </a>

                                                                <div className="dropdown-menu dropdown-menu-end">
                                                                    <a className="dropdown-item" href="#">Action</a>
                                                                    <a className="dropdown-item" href="#">Another action</a>
                                                                    <a className="dropdown-item" href="#">Something else here</a>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <h5 className="card-title mb-0">Address</h5>
                                                    </div>
                                                    <div className="card-body py-3">
                                                        <form>
                                                            <div className="row">
                                                                <div className="mb-3 col-md-6">
                                                                    <label for="inputFirstName" className="form-label">First name</label>
                                                                    <input type="text" className="form-control" id="inputFirstName" placeholder="First name" />
                                                                </div>
                                                                <div className="mb-3 col-md-6">
                                                                    <label for="inputLastName" className="form-label">Last name</label>
                                                                    <input type="text" className="form-control" id="inputLastName" placeholder="Last name" />
                                                                </div>
                                                            </div>
                                                            <div className="mb-3">
                                                                <label for="inputEmail4" className="form-label">Email</label>
                                                                <input type="email" className="form-control" id="inputEmail4" placeholder="Email" />
                                                            </div>
                                                            <div className="mb-3">
                                                                <label for="inputAddress" className="form-label">Address</label>
                                                                <input type="text" className="form-control" id="inputAddress" placeholder="1234 Main St" />
                                                            </div>
                                                            <div className="mb-3">
                                                                <label for="inputAddress2" className="form-label">Address 2</label>
                                                                <input type="text" className="form-control" id="inputAddress2" placeholder="Apartment, studio, or floor" />
                                                            </div>
                                                            <div className="row">
                                                                <div className="mb-3 col-md-6">
                                                                    <label for="inputCity" className="form-label">City</label>
                                                                    <input type="text" className="form-control" id="inputCity" />
                                                                </div>
                                                                <div className="mb-3 col-md-4">
                                                                    <label for="inputState" className="form-label">State</label>
                                                                    <select id="inputState" className="form-control">
                                                                        <option selected="">Choose...</option>
                                                                        <option>...</option>
                                                                    </select>
                                                                </div>
                                                                <div className="mb-3 col-md-2">
                                                                    <label for="inputZip" className="form-label">Zip</label>
                                                                    <input type="text" className="form-control" id="inputZip" />
                                                                </div>
                                                            </div>
                                                            <button type="submit" className="btn btn-primary">Save changes</button>
                                                        </form>
                                                    </div>
                                                </div>
                                            </Tab.Pane>
                                        </Tab.Content>
                                            </div>
                                        </div>
                                    </Tab.Container>

                            </div>
                        </div>
                    </main>
                    <Modal show={this.state.editProfileModal} onHide={this.handleClose} className='modal-lg'>
                        <Modal.Header closeButton>
                            <Modal.Title>Edit Profile</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <form>
                                <div className="row">
                                    <div className="col-md-8">
                                        <div className='row'>
                                            <div className="col-md-6 mb-3">
                                                <label for="inputUsername" className="form-label">First Name</label>
                                                <input type="text" className="form-control" id="inputUsername" placeholder="Username" />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label for="inputUsername" className="form-label">Last Name</label>
                                                <input type="text" className="form-control" id="inputUsername" placeholder="Username" />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label for="inputUsername" className="form-label">User ID</label>
                                                <input type="text" className="form-control" id="inputUsername" placeholder="Username" />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label for="inputUsername" className="form-label">Mobile Number</label>
                                                <input type="text" className="form-control" id="inputUsername" placeholder="Username" />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label for="inputUsername" className="form-label">Alternate Mobile Number</label>
                                                <input type="text" className="form-control" id="inputUsername" placeholder="Username" />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label for="inputUsername" className="form-label">Email</label>
                                                <input type="text" className="form-control" id="inputUsername" placeholder="Username" />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Date od Birth</label>
                                                <input className="form-control" type="text" name="datesingle" />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label for="inputState" className="form-label">Gender</label>
                                                <select className="form-select">
                                                    <option>Choose...</option>
                                                    <option>Male</option>
                                                    <option>Female</option>
                                                </select>
                                            </div>
                                        </div>
                                        <button type="submit" className="btn btn-primary">Save changes</button>


                                    </div>
                                    <div className="col-md-4">
                                        <div className="text-center">
                                            <img alt="Chris Wood" src={profileImg} className="rounded-circle img-responsive mt-2" width="128" height="128" />
                                            <div className="mt-2">
                                                <span className="btn btn-primary"><i className="fa fa-upload"></i> Upload</span>
                                            </div>
                                            <small>For best results, use an image at least 128px by 128px in .jpg format</small>
                                        </div>

                                    </div>
                                </div>

                            </form>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={this.handleClose}>
                                Close
                            </Button>
                            <Button variant="primary" onClick={this.handleClose}>
                                Save Changes
                            </Button>
                        </Modal.Footer>
                    </Modal>
                    <FooterComponent />
                </div>
            </div>
        );
    }

}

export default ProfileSettingsComponent;

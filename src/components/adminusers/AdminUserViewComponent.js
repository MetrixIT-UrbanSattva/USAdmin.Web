/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";
import { connect } from 'react-redux';
import { GetAdminUserDataById } from '../../actions/admin_users/AdminUsersActions'
class AdminUserViewComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      recordId: this.props.id,
      adminUserView: {}
    };
  }
  componentDidMount() {
    this.getBranchesView();
  }
  getBranchesView = () => {
    const id = this.props.recordId;
    this.props.GetAdminUserDataById(id, (resObj) => {
      if (resObj.status === '200') {
        const adminUserView = resObj.resData.result;
        this.setState({ adminUserView });
      } else {
        this.setState({ adminUserView: [] });
      }
    });
  }
  render() {
    return (
      <div>
        <form id="validation-form">
          <div className='row'>
            <div className='col-12 mb-3'>
              <label>Full Name</label> : {this.state.adminUserView.pName}<br />
              <label>DisplayName</label> : {this.state.adminUserView.mName}<br />
              <label>Primary Type</label> : {this.state.adminUserView.mpType}<br />
              <label>Email</label> : {this.state.adminUserView.emID}<br />
              <label>Alternate Email</label> : {this.state.adminUserView.altEmID}<br />
              <label>User ID*</label> : {this.state.adminUserView.refUID}<br />
              <label>Mobile Nmumber</label> : {this.state.adminUserView.mobCcNum}<br />
              <label>Alternate Mobile Nmumber</label> : {this.state.adminUserView.altMobNum}<br />
              <label>Status </label> : {this.state.adminUserView.uHoda}<br />
              <label>User Type</label> : {this.state.adminUserView.uRakam}<br />
              <label>User Role</label> : {this.state.adminUserView.uPatra}<br />
              <label>Designation</label> : {this.state.adminUserView.uStayi}<br />
              <label>Gender</label> : {this.state.adminUserView.lingam}<br />
            </div>
          </div>
        </form>

      </div>
    )
  }
}
const mapStateToProps = (state) => ({
  VoBranchesReducer: state.VoBranchesReducer
});
const mapDistachToProps = (dispatch) => ({
  GetAdminUserDataById: (id, cb) => dispatch(GetAdminUserDataById(id, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(AdminUserViewComponent);
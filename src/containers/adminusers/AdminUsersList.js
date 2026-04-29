/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';

import hashHistory from '../../hashHistory';
import { AdminUsersListComponent } from '../../components/adminusers';
import { GetAdminUsersList } from '../../actions/admin_users/AdminUsersActions';

class AdminUsersList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      hide: false,
      placement: 'end',
      sortBy: '',
      actPgNum: 1,
      recordId: '',
      searchStr: '',
      rLimit: 10,
      usersList: [],
      usersListCount: 0,
      editHide: false
    };
  }

  handleShow = () => this.setState({ show: !this.state.show });
  handleClose = () => this.setState({ show: false });
  handleCloseView = () => this.setState({ hide: false });
  handleCloseEdit = () => this.setState({ editHide: false })

  componentDidMount = () => {
    const { actPgNum, rLimit, searchStr } = this.state;
    this.handlePostUserData(actPgNum, rLimit, searchStr);
  }
  handlePostUserData = (actPgNum, rLimit, searchStr) => {
    const reqBody = { actPgNum, rLimit, searchStr };
    this.props.GetAdminUsersList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ usersList: resObj.resData.result.admnUsersList, usersListCount: resObj.resData.result.admnUsersListCount, actPgNum, rLimit, searchStr });
      }
    });
  }

  getUsersList = () => this.componentDidMount();
  handleChangeSearch = (event) => {
    this.setState({ searchStr: event.target.value });
    if (event.target.value === '') {
      this.handlePostUserData(this.state.actPgNum, this.state.rLimit, '');
    }
  }
  handleKeyInput = (e) => e.key === "Enter" && this.componentDidMount();

  handleChangePage = (crntPgNum) => this.handlePostUserData(crntPgNum, this.state.rLimit, this.state.searchStr);
  handleChangeLimit = (event) => {
    let rLimit = Number(event.target.value);
    this.setState({ rLimit, actPgNum: 1 });
    this.handlePostUserData(1, rLimit, this.state.searchStr);
  }

  handleEditUser = (id) => {
    this.setState({  editHide: true, recordId: id })
  }
  handleViewUser = (id) => {
    this.setState({ hide: true, recordId: id });
  }
  render() {
    return <AdminUsersListComponent state={this.state} handleShow={this.handleShow} handleClose={this.handleClose}
      getUsersList={this.getUsersList} handleChangeSearch={this.handleChangeSearch} handleKeyInput={this.handleKeyInput}
      handleChangePage={this.handleChangePage} handleChangeLimit={this.handleChangeLimit} handleCloseView={this.handleCloseView}
      handleEditUser={this.handleEditUser} handleViewUser={this.handleViewUser} handleCloseEdit={this.handleCloseEdit}
    />;
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  GetAdminUsersList: (body, callback) => dispatch(GetAdminUsersList(body, callback)),
});

export default connect(mapStateToProps, mapDistachToProps)(AdminUsersList);

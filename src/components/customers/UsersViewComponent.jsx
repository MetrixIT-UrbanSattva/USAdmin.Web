/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import React, { Component } from 'react'
import { connect } from 'react-redux';
import { postVocUserView } from '../../actions/customers/CustomersActions';

class VocUsersViewComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      resData: {}
    }
  }

  componentDidMount = () => {
    const reqBody = {recordId: this.props.recordId};
    this.props.postVocUserView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ resData: resObj.resData })
      }
    })
  }

  render() {
    return (
      <div>
        <form id="validation-form">
          <div className='row'>
            <div className='col-12 mb-3'>
              <label>Vendor Name</label> : {this.state.resData.voName}<br />
              <label>Vendor Code</label> : {this.state.resData.voCode}<br />
              <label>Full Name</label> : {this.state.resData.pName}<br />
              <label>Display Name</label> : {this.state.resData.mName}<br />
              <label>User ID</label> : {this.state.resData.refUID}<br />
              <label>Status</label> : {this.state.resData.uHoda}<br />
              <label>Primary</label> : {this.state.resData.mpType}<br />
              <label>Mobile Code </label> : {this.state.resData.mobCc}<br />
              <label>Mobile Number </label> : {this.state.resData.mobNum}<br />
              <label>Mobile Code Number </label> : {this.state.resData.mobCcNum}<br />
              <label>Alternate Mobile Code </label> : {this.state.resData.altMobCc}<br />
              <label>AlternateMobile Number </label> : {this.state.resData.altMobNum}<br />
              <label>AlternateMobile Code Number </label> : {this.state.resData.altMobCcNum}<br />
              <label>Email</label> : {this.state.resData.emID}<br />
              <label>Alternate Email</label> : {this.state.resData.altEmID}<br />
              <label>Date of Birth</label> : {this.state.resData.ptRoju}<br />
              <label>Gender</label> : {this.state.resData.lingam}<br />
            </div>
          </div>
        </form>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  postVocUserView: (body, cb) => dispatch(postVocUserView(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(VocUsersViewComponent);

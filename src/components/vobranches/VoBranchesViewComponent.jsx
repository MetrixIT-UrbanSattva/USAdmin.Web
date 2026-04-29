/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import React from 'react';
import {connect} from 'react-redux';

import {PostVoBranchesView} from '../../actions/vendors/VoBranchesActions';

class VoBranchesViewComponent extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      viewData: {}
    };
  }
  componentDidMount() {
    this.getBranchesView();
  }

  getBranchesView = () => {
    const reqBody = { recordId: this.props.recordId };
    this.props.PostVoBranchesView(reqBody, (resObj) => {
      if (resObj.status === '200') {
        this.setState({viewData: resObj.resData.result});
      }
    });
  }
  render() {
    const { voName, saka, sCode, sHoda, sGstNum, cp, mobCc, mobNum, altMobCc, altMobNum, emID, altEmID, lName, intiNum, veedhi, lmark, desam, pincode, rastr, jilla, mandal, vuru } = this.state.viewData;
    return (
      <div>
        <div className='row'>
          <label className='form-label'>Vender: {voName}</label>
          <label className='form-label'>Branch Name: {saka}</label>
          <label className='form-label'>Branch Code: {sCode}</label>
          <label className='form-label'>Branch Status: {sHoda}</label>
          <label className='form-label'>Branch - GST Number: {sGstNum}</label>
          <label className='form-label'>Branch - Contact Person : {cp}</label>
          <label className='form-label'>mobileCode: {mobCc}</label>
          <label className='form-label'>mobile Number: {mobNum}</label>
          <label className='form-label'>Alternate Mobile Code: {altMobCc}</label>
          <label className='form-label'>Alternate Mobile: {altMobNum}</label>
          <label className='form-label'>Contact Email ID : {emID}</label>
          <label className='form-label'>Contact Alternate Email ID: {altEmID}</label>
          <label className='form-label'>Location Name: {lName}</label>
          <label className='form-label'>House Number: {intiNum}</label>
          <label className='form-label'>Street / Area: {veedhi}</label>
          <label className='form-label'>Landmark: {lmark}</label>
          <label className='form-label'>Country: {desam}</label>
          <label className='form-label'>Pincode: {pincode}</label>
          <label className='form-label'>State: {rastr}</label>
          <label className='form-label'>District: {jilla}</label>
          <label className='form-label'>Mandal: {mandal}</label>
          <label className='form-label'>Village / Area Locality: {vuru}</label>
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({
  VoBranchesReducer: state.VoBranchesReducer
});
const mapDistachToProps = (dispatch) => ({
  PostVoBranchesView: (body, cb) => dispatch(PostVoBranchesView(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VoBranchesViewComponent);

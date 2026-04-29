/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import React, { Component } from 'react'
import { connect } from 'react-redux';
import { PostItemReviewRatingView } from '../../actions/itemReviewRatings/ItemReviewRatingActions';

class ItmRvwRtngViewComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      resData: {},
    }
  }
  componentDidMount = () => {
    const id = this.props.id
    const reqBody = { id };
    this.props.PostItemReviewRatingView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ resData: resObj.resData.result })
      }
    })
  }
  render() {
    return (
      <div>
        <form id="validation-form">
          <div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Vendor Name</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.voName}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Customers</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.pName}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Mobile Num</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.mobCcNum}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Email-Id</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.emID}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Order Number</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.soCode}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Order Item</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.item}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Order Item Num</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.soiCode}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Rating</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.rating}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Display Status</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.dHoda}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Status</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.hoda}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Status History</h6>
              </div>
              <div className='col-2'>
                {this.state.resData.hodaNotes && this.state.resData.hodaNotes.length > 0 &&
                  this.state.resData.hodaNotes.map((list, i) => {
                    return (
                      <select className='form-control'>
                        <option value=''>Status History</option>
                        <option value={list.hoda}><td>Status:{list.hoda}</td></option>
                        <option value={list.notes}><td>Notes:{list.notes}</td></option>
                        <option value={list.cDtStr}><td>Date&&Time:{list.cDtStr}</td></option>
                      </select>
                    )
                  })
                }
              </div>
            </div>
          </div>
        </form>
      </div>
    )
  }
}
const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostItemReviewRatingView: (body, cb) => dispatch(PostItemReviewRatingView(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(ItmRvwRtngViewComponent);

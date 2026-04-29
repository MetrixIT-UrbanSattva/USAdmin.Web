/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import Accordion from 'react-bootstrap/Accordion';
import moment from 'moment';

import { PostItemReviewRatingUpdate } from '../../actions/itemReviewRatings/ItemReviewRatingActions';
import { PostItemReviewRatingView } from '../../actions/itemReviewRatings/ItemReviewRatingActions';

class ItemReviewRatingEditComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      id: props.id,
      resData: {},
      rating: '',
      review: '',
      reviewTitle: '',
      helpflCount: '',
      searchString: '',
      hodaNotes: '',
    }
  }
  componentDidMount = () => {
    const id = this.state.id
    const reqBody = { id };
    this.props.PostItemReviewRatingView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        const resData = resObj.resData.result;
        const hodaNotes = resData.hodaNotes.length > 0 ? resData.hodaNotes[0].notes : '';
        this.setState({ resData, helpflCount: resData.hCount, rating: resData.rating, reviewTitle: resData.reviewTitle, review: resData.review, hodaNotes })
      } else {
        this.setState({ resData: {}, helpflCount: '', rating: '', reviewTitle: '', review: '', hodaNotes: ''})
      }
    })
  }
  itemReviewRatingEdit = () => {
    if (!this.state.rating) {
      this.setState({ errorMsg: 'Rating is required' });
    } else if (!this.state.hodaNotes) {
      this.setState({ errorMsg: 'Status Notes is required' });
    } else if (!this.state.helpflCount) {
      this.setState({ errorMsg: 'Helpfull Count is required' });
    } else {
      const data = this.state.resData.hodaNotes.find(item => item.notes === this.state.hodaNotes);
      const notes =  this.setNotes();
      const hodaNotes = [notes, ...this.state.resData.hodaNotes];
      const oldObj = {
        id: this.state.id,
        rating: this.state.resData.rating,
        review: this.state.resData.review,
        reviewTitle: this.state.resData.reviewTitle,
        helpflCount: this.state.resData.hCount,
        hodaNotes: this.state.resData.hodaNotes,
      }
      const reqBody = {
        id: this.state.id,
        rating: this.state.rating,
        review: this.state.review,
        reviewTitle: this.state.reviewTitle,
        helpflCount: this.state.helpflCount,
        hodaNotes: data && data._id ? this.state.resData.hodaNotes : hodaNotes,
      }
      if(JSON.stringify(oldObj) ===  JSON.stringify(reqBody)) {
       alert("There are No Changes")
      } else {
        this.props.PostItemReviewRatingUpdate(reqBody, (resObj) => {
          if (resObj.status == '200') {
            this.props.handleUserList(1, '', 5);
            this.props.handleApiCall();
            this.props.handleClose();
          }
        })
      }
    }
  }
  setNotes = () => {
    const utcMoment = moment.utc();
    const cDtStr =  utcMoment.format('YYYY-MM-DD HH:mm:ss')
    const _id = moment(cDtStr, 'YYYY-MM-DD HH:mm:ss').valueOf();
    return {
      _id,
      notes: this.state.hodaNotes,
      hoda: this.state.resData.hoda,
      cDtStr
    }
  }
  render() {
    const {resData} = this.state;
    return (
      <div>
        <Accordion defaultActiveKey='0'>
          <Accordion.Item eventKey='0'>
            <Accordion.Header>Item Review Rating Update</Accordion.Header>
            <Accordion.Body>
              <form id='validation-form'>
                <div className='row'>
                  <div className='col-4'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Vendor Name</label>
                      <input type='text' className='form-control' value={resData.voName} disabled />
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Customer</label>
                      <input type='text' className='form-control' value={resData.pName} disabled />
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Item<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={resData.item} disabled />
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Rating<span className='text-danger'>*</span></label>
                      <select className='form-control' placeholder='Rating' value={this.state.rating} onChange={(e) => this.setState({ rating: e.target.value, errorMsg: '' })}>
                        <option value=''>Select</option>
                        <option value='1'>1</option>
                        <option value='2'>2</option>
                        <option value='3'>3</option>
                        <option value='4'>4</option>
                        <option value='5'>5</option>
                      </select>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Status<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={resData.hoda} disabled />
                    </div>
                  </div>
                </div>
                <div className='row'>
                  <div className='col-4'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Status Notes<span className='text-danger'>*</span></label>
                      <textarea className='form-control' value = {this.state.hodaNotes} onChange={(e) => this.setState({ hodaNotes: e.target.value, errorMsg: '' })}name='validation-text'></textarea>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Review Title</label>
                      <input type='text' className='form-control' value={this.state.reviewTitle} onChange={(e) => this.setState({ reviewTitle: e.target.value, errorMsg: '' })} />
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>HelpFull Count<span className='text-danger'>*</span></label>
                      <select className='form-control' placeholder='Helpfull Count' value={this.state.helpflCount} onChange={(e) => this.setState({ helpflCount: e.target.value, errorMsg: '' })}>
                        <option value=''>Select</option>
                        <option value='0'>0</option>
                        <option value='1'>1</option>
                        <option value='2'>2</option>
                        <option value='3'>3</option>
                        <option value='4'>4</option>
                        <option value='5'>5</option>
                        <option value='6'>6</option>
                        <option value='7'>7</option>
                        <option value='8'>8</option>
                        <option value='9'>9</option>
                        <option value='10'>10</option>
                      </select>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Review Description</label>
                      <textarea className='form-control' name='validation-text' value={this.state.review} onChange={(e) => this.setState({ review: e.target.value, errorMsg: '' })}></textarea>
                    </div>
                  </div>
                </div>
                <p className='text-danger text-center'>{this.state.errorMsg}</p>
                <div className='text-danger text-center'></div>
                <div className='text-center'>
                  <button type="button" className="btn btn-primary btn-sm" onClick={this.itemReviewRatingEdit}>Submit</button>
                </div>
              </form>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

      </div>
    )
  }
}
const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostItemReviewRatingUpdate: (body, cb) => dispatch(PostItemReviewRatingUpdate(body, cb)),
  PostItemReviewRatingView: (body, cb) => dispatch(PostItemReviewRatingView(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(ItemReviewRatingEditComponent);


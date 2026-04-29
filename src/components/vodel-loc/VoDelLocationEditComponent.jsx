/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";
import { connect } from 'react-redux';

import { PostVoDeliveryLoView, PutVoDeliveryLoEdit } from '../../actions/vodeliverylo/VoDeliveryLoActions'

class VoDelLocationEditComponent extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            recordId: '',
            vndrName: '',
            vndrCode: '',
            country: '',
            countryCode: '',
            state: '',
            stateCode: '',
            district: '',
            districtCode: '',
            pincode: '',
            locationName: '',
            status: '',
            locationType: '',
            errorMessage: '',
            isDisable: false

        };
    }

    componentDidMount() {
        this.getVoDelLocationView(this.props.recordId);
    }

    getVoDelLocationView = (recordId) => {
        const reqBody = { recordId };
        this.props.PostVoDeliveryLoView(reqBody, (resObj) => {
            if (resObj.status === '200') {
                let res = resObj.resData.result;
                let resData = this.setData(res);
                this.setState({ ...resData, resData })
            }
        });
    }

    setData = (resObj) => {
        return {
            recordId: resObj._id,
            vndrName: resObj.voName,
            vndrCode: resObj.voCode,
            country: resObj.desam,
            countryCode: resObj.desamCode,
            state: resObj.rastr,
            stateCode: resObj.rastrCode,
            district: resObj.jilla,
            districtCode: resObj.jillaCode,
            pincode: resObj.pincode,
            locationName: resObj.lName,
            status: resObj.hoda,
            locationType: resObj.lType,
        }
    }

    handleCreate = () => {
        const { recordId, vndrName, vndrCode, country, countryCode, state, stateCode, district, districtCode, pincode, locationName, status, locationType } = this.state

        if (!locationName) {
            this.setState({ errorMessage: 'Location Number Required' })
        } else if (!status) {
            this.setState({ errorMessage: 'Status Is Required' })
        } else {
            this.setState({ isDisable: true });
            const reqObj = {
                recordId,
                voName: vndrName,
                voCode: vndrCode,
                desam: country,
                desamCode: countryCode,
                rastr: state,
                rastrCode: stateCode,
                jilla: district,
                jillaCode: districtCode,
                pincode: pincode,
                lType: locationType,
                lName: locationName,
                hoda: status
            };
            this.props.PutVoDeliveryLoEdit(reqObj, (resObj) => {
                if (resObj && resObj.status == '200') {
                    this.setState({ isDisable: false });
                    this.props.handleClose();
                    this.props.getVoDeliveryLoList(1, this.props.rLmt, '');
                } else {
                    this.setState({ isDisable: false, errorMessage: 'Branch Update failed' });
                }
            })
        }
    }

    render() {
        const { vndrName, locationType, locationName, country, state, district, pincode, status, errorMessage, isDisable } = this.state;
        return (
            <form id='validation-form'>
                <div className="row">
                    <label>Vendor Name: {vndrName}</label>
                    {locationType === 'All Over Glob' &&
                        <div className='row'>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                                    <input type='text' className='form-control' value={locationName} onChange={(event) => this.setState({ locationName: event.target.value, errorMessage: '' })} placeholder='Location Name' />
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                                    <select value={status} onChange={(event) => this.setState({ status: event.target.value, errorMessage: '' })} className='form-control'>
                                        <option value=''>Select</option>
                                        <option value='Active'>Active</option>
                                        <option value='Inactive'>Inactive</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    }
                    {locationType === 'All Over Country' &&
                        <div className="row">
                            <div className='col-3'>
                                <div className='mb-1 error-placeholder'>
                                    <label className='form-label'>Country: {country}</label>
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                                    <input type='text' className='form-control' value={locationName} onChange={(event) => this.setState({ locationName: event.target.value, errorMessage: '' })} placeholder='Location Name' />
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                                    <select value={status} onChange={(event) => this.setState({ status: event.target.value, errorMessage: '' })} className='form-control'>
                                        <option value=''>Select</option>
                                        <option value='Active'>Active</option>
                                        <option value='Inactive'>Inactive</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    }
                    {locationType === 'All Over State' &&
                        <div className="row">
                            <div className='col-3'>
                                <div className='mb-1 error-placeholder'>
                                    <label className='form-label'>Country: {country}</label>
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-1 error-placeholder'>
                                    <label className='form-label'> State: {state}</label>
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                                    <input type='text' className='form-control' value={locationName} onChange={(event) => this.setState({ locationName: event.target.value, errorMessage: '' })} placeholder='Location Name' />
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                                    <select value={status} onChange={(event) => this.setState({ status: event.target.value, errorMessage: '' })} className='form-control'>
                                        <option value=''>Select</option>
                                        <option value='Active'>Active</option>
                                        <option value='Inactive'>Inactive</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    }
                    {(locationType === 'All Over District' || locationType === 'All Over City') &&
                        <div className="row">
                            <div className='col-3'>
                                <div className='mb-1 error-placeholder'>
                                    <label className='form-label'>Country: {country}</label>
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-1 error-placeholder'>
                                    <label className='form-label'>State: {state}</label>
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-1 error-placeholder'>
                                    <label className='form-label'> District: {district}</label>
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                                    <input type='text' className='form-control' value={locationName} onChange={(event) => this.setState({ locationName: event.target.value, errorMessage: '' })} placeholder='Location Name' />
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                                    <select value={status} onChange={(event) => this.setState({ status: event.target.value, errorMessage: '' })} className='form-control'>
                                        <option value=''>Select</option>
                                        <option value='Active'>Active</option>
                                        <option value='Inactive'>Inactive</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    }
                    {(locationType === 'All Over Zip' || locationType === 'All Over Pincode') &&
                        <div className="row">
                            <div className='col-3'>
                                <div className='mb-1 error-placeholder'>
                                    <label className='form-label'>Country: {country}</label>
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'> Pincode: {pincode}</label>
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                                    <input type='text' className='form-control' value={locationName} onChange={(event) => this.setState({ locationName: event.target.value, errorMessage: '' })} placeholder='Location Name' />
                                </div>
                            </div>
                            <div className='col-3'>
                                <div className='mb-3 error-placeholder'>
                                    <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                                    <select value={status} onChange={(event) => this.setState({ status: event.target.value, errorMessage: '' })} className='form-control'>
                                        <option value=''>Select</option>
                                        <option value='Active'>Active</option>
                                        <option value='Inactive'>Inactive</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    }
                </div>
                <div className='mb-3 d-flex flex-column align-items-center'>
                    <p className='text-danger'>{errorMessage}</p>
                    <button className='btn btn-primary mt-3' disabled={isDisable} onClick={this.handleCreate}>Update </button>
                </div>

            </form>

        )
    }
}

const mapStateToProps = (state) => ({
    VoDelLocationReducer: state.VoDelLocationReducer
});
const mapDistachToProps = (dispatch) => ({
    PostVoDeliveryLoView: (body, cb) => dispatch(PostVoDeliveryLoView(body, cb)),
    PutVoDeliveryLoEdit: (body, cb) => dispatch(PutVoDeliveryLoEdit(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VoDelLocationEditComponent);
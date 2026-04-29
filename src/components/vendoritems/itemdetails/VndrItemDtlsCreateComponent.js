/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';

import { PostVoItemDetailsCreate } from '../../../actions/vendorItems/ItemDetailsActions'
import { PostVendorOrganisationList } from '../../../actions/vendororgs/VendorOrganisationAction';
import VndrItmAboutDtlsCreateComponent from './VndrItmAboutDtlsCreateComponent';
import VndrItmTechDtlsCreateComponent from './VndrItmTechDtlsCreateComponent.js';
import VndrItmPointsDtlsCreateComponent from './VndrItmPointsDtlsCreateComponent';

class VndrItemDtlsCreateComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      activePage: 1,
      venItems: {},
      placement: 'end',
      id: '',
      itemSubCategoryList: [],
      vndrOrgsList: props.vndrOrgsList,
      errorMsg: '',
      type: '',
      techType: '',
      pointsType: '',
      title: '',
      desc: '',
      label: '',
      value: '',
      point: '',
      itemAboutData: [{ index: Math.random(), type: '', seq: 1, title: '', desc: '' }],
      itemTechData: [{ index: Math.random(), techType: '', seq: 1, label: '', value: '' }],
      itemPointData: [{ index: Math.random(), seq: 1, point: '' }],
      data: '',
      techData: '',
      pointData: '',
      aboutItem: [],
      techDetails: [],
      itemPoints: [],
      vndrCreateItem: {}
    }
  }
  handleValidation = () => {
    this.handleAboutDataValdn(this.state.itemAboutData, 0, abtRes => {
      if (abtRes == 'Success') {
        this.handleTechDataValdn(this.state.itemTechData, 0, techRes => {
          if (techRes == 'Success') {
            this.handlePointDataValdn(this.state.itemPointData, 0, ptRes => {
              if (ptRes == 'Success') {
                const {data} = this.props;
                const reqBody = {
                  vendorOrgId: data.vndrOrg,
                  voName: data.voName,
                  voCode: data.voCode,
                  voContractId: data.voc,
                  voContractCode: data.vocCode,
                  item: data.item,
                  itemCode: data.itemCode,
                  voItem: data._id,
                  voItemCode: data.voiCode,
                  itemSection: data.vibagam,
                  itemGroup: data.samuham,
                  itemCategory: data.vargam,
                  itemSubCategory: data.upaVargam,
                  itemType: data.rakam,
                  originCountry: data.madeCountry,
                  headQuarters: data.hqMain,
                  producer: data.maker,
                  brand: data.make,
                  model: data.model,
                  itemCommonName: data.icn,
                  itemName: data.itemPeru,
                  status: data.custHoda,
                  aboutItem: this.state.itemAboutData,
                  techDetails: this.state.itemTechData,
                  itemPoints: this.state.itemPointData,
                };
                this.props.PostVoItemDetailsCreate(reqBody, (resObj) => {
                  if(resObj && resObj.status == '200'){
                    this.props.onClose();
                  }else {
                    alert('Create Failed')
                  }
                })
              }
            });
          }
        })
      }
    });
  }
  handleAboutDataValdn = (itemAboutData, i, callback) => {
    const data = itemAboutData;
    if (i < data.length) {
      if (!data[i].desc) {
        this.setState({ errorMsg: 'About Description is required' });
        callback('Failed');
      } else {
        this.handleAboutDataValdn(itemAboutData, i + 1, callback);
      }
    } else {
      callback('Success');
    }
  }
  handleTechDataValdn = (itemTechData, j, callback) => {
    const techdata = itemTechData;
    if (j < techdata.length) {
      if (!techdata[j].label) {
        this.setState({ errorMsg: 'Technical Title is required' });
        callback('Failed');
      } else if (!techdata[j].value) {
        this.setState({ errorMsg: 'Technical Description is required' });
        callback('Failed');
      } else {
        this.handleTechDataValdn(itemTechData, j + 1, callback);
      }
    } else {
      callback('Success');
    }
  }
  handlePointDataValdn = (itemPointData, k, callback) => {
    const pointdata = itemPointData;
    if (k < pointdata.length) {
      if (!pointdata[k].point) {
        this.setState({ errorMsg: 'Point is required' });
        callback('Failed');
      } else {
        this.handlePointDataValdn(itemPointData, k + 1, callback);
      }
    } else {
      callback('Success');
    }
  }

  handleShow = () => this.setState({ show: !this.state.show });
  handleClose = () => this.setState({ show: false });
  typeChange = (e) => this.setState({ type: e.target.value });
  techTypeChange = (e) => this.setState({ techType: e.target.value });
  pointsTypeChange = (e) => this.setState({ pointsType: e.target.value });

  addRowForAboutData = (e) => {
    const {itemAboutData} = this.state;
    const data = [{ index: Math.random(), type: '', seq: itemAboutData.length + 1, title: '', desc: '' }];
    const arrayData = [...itemAboutData, ...data];
    this.setState({ itemAboutData: arrayData });
  }
  addRowForTechData = (e) => {
    const {itemTechData} = this.state;
    const techData = [{ index: Math.random(), techType: '', seq: itemTechData.length + 1, label: '', value: '' }];
    const arrayData = [...itemTechData, ...techData];
    this.setState({ itemTechData: arrayData })
  }
  addRowPointsData = (e) => {
    const {itemPointData} = this.state;
    const pointData = [{ index: Math.random(), pointType: '', seq: itemPointData.length + 1, point: '' }];
    const arrayData = [...itemPointData, ...pointData];
    this.setState({ itemPointData: arrayData });
  }

  handleHide = () => {
    this.setState({ itemAboutData: [{ index: Math.random(), title: '', desc: '' }] });
  }
  deleteItemUnit = (val, type) => {
    if (type == 'title') {
      const data = this.state.itemAboutData.filter(r => r !== val);
      this.setState({ itemAboutData: data })
    } else if (type == 'tech') {
      const techData = this.state.itemTechData.filter(r => r !== val);
      this.setState({ itemTechData: techData })
    } else {
      const pointData = this.state.itemPointData.filter(r => r !== val);
      this.setState({ itemPointData: pointData })
    }
  }

  render() {
    return (
      <div className='wrapper'>
        <form id='validation-form'>
          <div className='row'>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Vendor Organization Name<span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.voName} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Vendor Organization <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.vndrOrg} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Item Code <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.itemCode} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Item Section <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.vibagam} />
               
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Item Group <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.samuham} />
                
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Item Category <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.vargam} />
               
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Item Sub Category <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.upaVargam} />
               
              </div>
            </div>

            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Brand <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.make} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 erroicnr-placeholder'>
                <label className='form-label'>Item Name <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Item Name' disabled value={this.props.data.itemPeru} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Item Common Name <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Item Common Name' disabled value={this.props.data.icn} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3'>
                <label className='form-label'>Status <span className='text-danger'>*</span> </label>
                <select className='form-select' disabled value={this.props.data.custHoda} >
                  <option value=''>{this.props.data.custHoda}</option>
                </select>
              </div>
            </div>
          </div>
          <div className='row'>
            <h3>Units</h3>
            <div className='col-4'>
              <div className='mb-3'>
                <label className='form-label'>Units Code <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.voiCode} />
               
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Units <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Brand' disabled value={this.props.data.units} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 erroicnr-placeholder'>
                <label className='form-label'> SKE <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Item Name' disabled value={this.props.data.iSkuNum} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'> MRP <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Item Common Name' disabled value={this.props.data.iMrp} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 erroicnr-placeholder'>
                <label className='form-label'> Selling Pricce <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Item Name' disabled value={this.props.data.isPrice} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'> GST% <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' name='validation-email' placeholder='Item Common Name' disabled value={this.props.data.iGst} />
              </div>
            </div>
          </div>

          <VndrItmAboutDtlsCreateComponent aboutData={this.state.itemAboutData} addRowForAboutData={this.addRowForAboutData} deleteItemUnit={this.deleteItemUnit} />
          <VndrItmTechDtlsCreateComponent techData={this.state.itemTechData} addRowForTechData={this.addRowForTechData} deleteItemUnit={this.deleteItemUnit} />
          <VndrItmPointsDtlsCreateComponent pointData={this.state.itemPointData} addRowPointsData={this.addRowPointsData} deleteItemUnit={this.deleteItemUnit} />
          <p className='text-danger'>{this.state.errorMsg}</p>
          <div className=' text-center mt-3'>
            <button type='button' className='btn btn-outline-success' onClick={this.handleValidation}>Create</button>
          </div>
        </form>
        {/* Off Canvas End */}
      </div>
    );
  }

}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostVoItemDetailsCreate: (body, cb) => dispatch(PostVoItemDetailsCreate(body, cb)),
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(VndrItemDtlsCreateComponent);

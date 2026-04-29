import React, { Component } from 'react';
import { connect } from 'react-redux';
import Accordion from 'react-bootstrap/Accordion';
import axios from 'axios';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Creatable from 'react-select/creatable';
var { v4: uuidv4 } = require('uuid');

import apiCall from '../../../config/apis.json';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import ItemSubCatageoryData from '../../../config/data/ItemSubCatageory.json';
import VndrItemUnitsCreateComponent from './VndrItemUnitsCreateComponent';
import localForage from '../../hooks/localForage';

class VendorItemCreateComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      placement: 'end',
      vndrOrgsList: [],
      vendorOrg: '',
      itemSection: '',
      packType: '',
      itemGroup: '',
      itemCategory: '',
      itemSubCategoryList: [],
      isDisable: true,
      itemSubCategory: '',
      madeCountry: '',
      mainHeadQuarters: '',
      manufacturer: '',
      brand: '',
      model: '',
      itemName: '',
      itemSearchData: [],
      itemSearchDataValue: '',
      itemCommonName: '',
      status: '',
      itemFiles: [],
      updateItemFiles: [],
      mediaSize: 0,
      errorMsg: '',
      itemUnitsData: [{ id: uuidv4(), unit: '', iskuNum: '', unitQty: '', mrp: '', sellingPrice: '', minQty: '', maxQty: '', custStatus: '', vndrStatus: '', gst: '', volume: '', itemWeight: '', discountAmount: '', discountPercent: '' }],
      accesstoken: ''
    }
  }
  async componentDidMount() {
    this.getVndrOrgList();
    const accesstoken = await localForage.getItem('accesstoken');
    this.setState({ accesstoken: accesstoken.value })
  };
  getVndrOrgList = () => {
    const reqBody = {
      activePage: 1,
      pageLimit: 20,
      searchString: ''
    }
    this.props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ vndrOrgsList: resObj.resData.VndrOrgList })
      } else {
        this.setState({ vndrOrgsList: [] })
      }
    });
  }
  handleHide = () => {
    this.setState({ itemFiles: [], updateItemFiles: [], itemUnitsData: [{ id: uuidv4(), unit: '', iskuNum: '', unitQty: '', mrp: '', sellingPrice: '', minQty: '', maxQty: '', custStatus: '', vndrStatus: '', gst: '', volume: '', itemWeight: '', discountAmount: '' , discountPercent: '' }], vendorOrg: '', itemSection: '', itemGroup: '', itemCategory: '', itemSubCategory: '', madeCountry: '', mainHeadQuarters: '', manufacturer: '', brand: '', model: '', itemName: '', status: '', errorMsg: '', itemSearchData: [], itemSearchDataValue: ''})
    this.props.onHide();
  }
  handleChangeItemCateogory = (e) => {
    const itemSubCategoryData = ItemSubCatageoryData[e.target.value];
    const itemSubCategoryList = itemSubCategoryData.length > 0 ? itemSubCategoryData : [];
    const isDisable = itemSubCategoryList.length > 0 ? false : true;
    this.setState({ itemCategory: e.target.value, errorMsg: '', itemSubCategoryList, isDisable })
  }
  handleKeyDown = event => {
    if (!this.state.itemSearchDataValue) return
    switch (event.key) {
      case 'Enter':
        this.setState({ itemSearchData: [...this.state.itemSearchData, this.createOption(this.state.itemSearchDataValue)], itemSearchDataValue: '' })
        event.preventDefault()
        break;
    }
  }
  createOption = label => ({ label, value: label })
  handleitemFiles = (event) => {
    this.validateMedia(event.target.files)
  }
  validateMedia = (files) => {
    var i;
    var dulpicateMediaArray = []
    var updateItemFiles = []
    let mediaSize = this.state.mediaSize;
    for (i = 0; i < files.length; i++) {
      let name = files[i].type.split('/');
      let checktype = name[0] == 'image';
      if (checktype) {
        let selectedMedia = {
          name: files[i].name,
          type: files[i].type,
          url: URL.createObjectURL(files[i])
        }
        mediaSize = mediaSize + files[i].size;
        dulpicateMediaArray.push(selectedMedia);
        updateItemFiles.push(files[i])
      } 
      this.setState({
        itemFiles: this.state.itemFiles.concat(dulpicateMediaArray),
        updateItemFiles: this.state.updateItemFiles.concat(updateItemFiles),
        mediaSize: mediaSize,
        errorMsg: ''
      })
    }
  }
  handleMediaDelete = (index) => {
    let itemFiles = this.state.itemFiles;
    let updateItemFiles = this.state.updateItemFiles;
    if (index >= 0) {
      itemFiles.splice(index, 1);
      updateItemFiles.splice(index, 1)
      this.setState({ itemFiles, updateItemFiles })
    }
  }
  deleteItemUnit = (record) => {
    const data = this.state.itemUnitsData.filter(r => r !== record);
    this.setState({ itemUnitsData: data, errorMsg: '' })
  }
  addUnitsRow = () => {
    const data = [{ id: uuidv4(), unit: '', iskuNum: '', unitQty: '', mrp: '', sellingPrice: '', minQty: '', maxQty: '', custStatus: '', vndrStatus: '', gst: '', volume: '', itemWeight: '', discountAmount: '' , discountPercent: '' }];
    const arrayData = [...this.state.itemUnitsData, ...data];
    this.setState({ itemUnitsData: arrayData })
  }
  errorMessage = () => {
    this.setState({ errorMsg: '' })
  }
  handleSubmit = () => {
    const { vndrOrgsList, vendorOrg, itemSection, itemGroup, itemCategory, itemSubCategory, madeCountry, mainHeadQuarters, manufacturer, brand, model, itemName, status, updateItemFiles, itemCommonName, itemSearchData, itemUnitsData, packType } = this.state;
    if (!vendorOrg) {
      this.setState({ errorMsg: "Vendor Organisation is required" });
    } else if (!itemSection) {
      this.setState({ errorMsg: "Item Section is required" });
    } else if (!itemGroup) {
      this.setState({ errorMsg: "Item Group is required" });
    } else if (!itemCategory) {
      this.setState({ errorMsg: "Item Category is required" });
    } else if (!itemSubCategory) {
      this.setState({ errorMsg: "Item Sub Category is required" });
    } else if (!manufacturer) {
      this.setState({ errorMsg: "Manufacturer is required" });
    } else if (!brand) {
      this.setState({ errorMsg: "Brand is required" });
    } else if (!itemName) {
      this.setState({ errorMsg: "Item Name is required" });
    } else if (itemSearchData.length == 0) {
      this.setState({ errorMsg: "Item Search Keys are required" });
    } else if (!itemCommonName) {
      this.setState({ errorMsg: "Item Common Name is required" });
    } else if (!status) {
      this.setState({ errorMsg: "Status is required" });
    } else if (updateItemFiles.length == 0) {
      this.setState({ errorMsg: "Atleast One Image is required" });
    } else {
      this.itemUnitValidation(itemUnitsData, 0, (resdata) => {
        if (resdata == 'Success') {
          const vendorOrgData = vndrOrgsList.length > 0 && vndrOrgsList.filter(item => item._id == vendorOrg);
          const itemSearch = itemSearchData.map(item => item.value);
          const units = itemUnitsData.map(item => item.unitQty + item.unit);
          const allData = this.setAllData(itemUnitsData);
          const reqBody = {
            vendorOrgId: vendorOrgData[0]._id,
            vendorOrgName: vendorOrgData[0].voName,
            vendorOrgCode: vendorOrgData[0].voCode,
            vendorOrgContract: "12434",
            vendorOrgContractCode: "124",
            itemSection,
            packType,
            itemGroup,
            itemCategory,
            itemSubCategory,
            madeCountry,
            mainHeadQuarters,
            manufacturer,
            brand,
            model,
            itemName,
            itemSearch,
            status,
            itemCommonName,
            units,
            unitsData: itemUnitsData,
            allData,
          }
          var data = new FormData();
          var x;
          for (x = 0; x < this.state.updateItemFiles.length; x++) {
            data.append('fileUploads', this.state.updateItemFiles[x]);
          }
          data.append('itemData', JSON.stringify(reqBody));
          let kmvadatoken = this.state.accesstoken
          const headers = { headers: { kmvadatoken } };
          axios.post(apiCall.postVndrOrgItemCreateAPI, data, headers)
            .then((res) => {
              if (res.data.status == '200') {
                // toast.success('Vendor Item Created Successfully');
                this.props.onHide();
                this.props.handleListApiCall();
                this.setState({ itemFiles: [], updateItemFiles: [], itemUnitsData: [{ index: Math.random(), unit: '', iskuNum: '', unitQty: 0, mrp: 0, sellingPrice: '', minQty: 0, maxQty: 0, custStatus: '', vndrStatus: '', gst: 0 }], vendorOrg: '', itemSection: '', itemGroup: '', itemCategory: '', itemSubCategory: '', madeCountry: '', mainHeadQuarters: '', manufacturer: '', brand: '', model: '', itemName: '', status: '', itemSearchData: [], itemSearchDataValue: '' })
              } else {
                // toast.success('Vendor Item Created Failed');
              }
            }).catch((err) => {
            });
        }
      });
    }
  }
  itemUnitValidation = (itemUnitsData, i, callback) => {
    const data = itemUnitsData;
    if (i < data.length) {
      if (!data[i].unit) {
        this.setState({ errorMsg: 'Unit is required' });
        callback('Failed');
      } else if (!data[i].unitQty) {
        this.setState({ errorMsg: 'Unit quantity is required ' });
        callback('Failed');
      } else if (Number(data[i].unitQty <= 0)) {
        this.setState({ errorMsg: 'Unit quantity should not be less than 1' });
        callback('Failed');
      } else if (!data[i].iskuNum) {
        this.setState({ errorMsg: 'Sku Number is required' });
        callback('Failed');
      } else if (!data[i].iskuNum) {
        this.setState({ errorMsg: 'Sku Number is required' });
        callback('Failed');
      } else if (!data[i].mrp) {
        this.setState({ errorMsg: 'Mrp is required' });
        callback('Failed');
      } else if (Number(data[i].mrp) <= 0) {
        this.setState({ errorMsg: 'Mrp should not be less than 1' });
        callback('Failed');
      } else if (!data[i].sellingPrice) {
        this.setState({ errorMsg: 'Selling Price is required' });
        callback('Failed');
      } else if (data[i].sellingPrice < 0) {
        this.setState({ errorMsg: 'Selling Price should not be less than 0' });
        callback('Failed');
      } else if (Number(data[i].sellingPrice) > Number(data[i].mrp)) {
        this.setState({ errorMsg: 'Selling Price should be less than or equal to Mrp' });
        callback('Failed');
      } else if (!data[i].custStatus) {
        this.setState({ errorMsg: 'Customer Status is required' });
        callback('Failed');
      } else {
        this.itemUnitValidation(itemUnitsData, i + 1, callback)
      }
    } else {
      callback('Success');
    }
  }
  setAllData =(itemUnitsData) => {
    const data = [];
    itemUnitsData.map((item, index) => {
      data.push({
        _id: item.id,
        units: item.unitQty + item.unit,
        isPrice: item.sellingPrice
      });
    });
    return data;
  }
  render() {
    const { vndrOrgsList, vendorOrg, itemSection, itemGroup, itemCategory, itemSubCategoryList, isDisable, itemSubCategory, madeCountry, mainHeadQuarters, manufacturer, brand, model, itemName, status, itemCommonName, packType } = this.state;
    return (
      <div>
        <div>
          {/* Off Canvas Start */}
          <Offcanvas show={this.props.show} onHide={this.handleHide} placement={this.state.placement} className="me-2">
            <Offcanvas.Header closeButton onClick={this.handleHide}>
              <Offcanvas.Title>Vendors Item Create</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <form id="validation-form">
                <div className='row'>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Vendor Organisation <span className="text-danger">*</span></label>
                      <div className="mb-3 error-placeholder">
                        <select className="form-control" name="validation-select" value={vendorOrg} onChange={(e) => { this.setState({ vendorOrg: e.target.value, errorMsg: '' }) }}>
                          <option value=''>Select Vendor Organisation...</option>
                          {vndrOrgsList.map((item, i) =>
                            <option value={item._id} key={i}>{item.voName}</option>
                          )}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Item Section <span className="text-danger">*</span></label>
                      <div className="mb-3 error-placeholder">
                        <select className="form-control" name="validation-select" value={itemSection} onChange={(e) => { this.setState({ itemSection: e.target.value, errorMsg: '' }) }}>
                          <option value=''>Select Item Section...</option>
                          <option value="Regular">Regular</option>itemSubCategoryList
                          <option value="Premium">Premium</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Pack Type</label>
                      <div className="mb-3 error-placeholder">
                        <select className="form-control" name="validation-select" value={packType} onChange={(e) => { this.setState({ packType: e.target.value }) }}>
                          <option value=''>Select Pack Type...</option>
                          <option value="Regular">Regular</option>itemSubCategoryList
                          <option value="Premium">Premium</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Item Group <span className="text-danger">*</span></label>
                      <div className="mb-3 error-placeholder">
                        <select className="form-control" name="validation-select" value={itemGroup} onChange={(e) => { this.setState({ itemGroup: e.target.value, errorMsg: '' }) }}>
                          <option value=''>Select Item Group...</option>
                          <option value="Regular">Regular</option>
                          <option value="Organic">Organic</option>
                          <option value="Natural">Natural</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Item Category <span className="text-danger">*</span></label>
                      <div className="mb-3 error-placeholder">
                        <select className="form-control" name="validation-select" value={itemCategory} onChange={this.handleChangeItemCateogory}>
                          <option value=''>Select Item Category...</option>
                          <option value="Pulses">Pulses</option>
                          <option value="Spices">Spices</option>
                          <option value="Cereals">Cereals</option>
                          <option value="Millets">Millets</option>
                          <option value="Oils">Oils</option>
                          <option value="Dry fruits">Dry Fruits</option>
                          <option value="Rice">Rice</option>
                          <option value="Others">Others</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Item Sub Category <span className="text-danger">*</span></label>
                      <div className="mb-3 error-placeholder">
                        <select className="form-control" name="validation-select" disabled={isDisable} value={itemSubCategory} onChange={(e) => { this.setState({ itemSubCategory: e.target.value, errorMsg: '' }) }}>
                          <option value=''>Select Item Sub Category...</option>
                          {itemSubCategoryList.map((item, i) =>
                            <option value={item.value} key={i}>{item.label}</option>
                          )}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Made Country</label>
                      <input type="text" className="form-control" placeholder="Made Country" value={madeCountry} onChange={(e) => { this.setState({ madeCountry: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Main Head Quarters</label>
                      <input type="text" className="form-control" placeholder="Main Head Quarters" value={mainHeadQuarters} onChange={(e) => { this.setState({ mainHeadQuarters: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Manufacturer <span className="text-danger">*</span></label>
                      <input type="text" className="form-control" placeholder="Manufacturer" value={manufacturer} onChange={(e) => { this.setState({ manufacturer: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Brand <span className="text-danger">*</span></label>
                      <input type="text" className="form-control" placeholder="Brand" value={brand} onChange={(e) => { this.setState({ brand: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Model</label>
                      <input type="text" className="form-control" placeholder="Model" value={model} onChange={(e) => { this.setState({ model: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Item Name <span className="text-danger">*</span></label>
                      <input type="text" className="form-control" placeholder="Item Name" value={itemName} onChange={(e) => { this.setState({ itemName: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-sm-3'>
                    <div className='form-group'>
                      <label>Item Search Keys <span className="text-danger">*</span></label>
                      <Creatable
                        isClearable
                        isMulti
                        onChange={(value) => this.setState({ itemSearchData: value, errorMsg: '' })}
                        inputValue={this.state.itemSearchDataValue}
                        menuIsOpen={false}
                        onKeyDown={this.handleKeyDown}
                        onInputChange={(value) => this.setState({ itemSearchDataValue: value, errorMsg: '' })}
                        value={this.state.itemSearchData}
                        components={{ DropdownIndicator: null }}
                        placeholder='Type and press enter'
                      />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Item Common Name <span className="text-danger">*</span></label>
                      <input type="text" className="form-control" placeholder="Item Common Name" value={itemCommonName} onChange={(e) => { this.setState({ itemCommonName: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Status <span className="text-danger">*</span></label>
                      <div className="mb-3 error-placeholder">
                        <select className="form-control" name="validation-select" value={status} onChange={(e) => { this.setState({ status: e.target.value, errorMsg: '' }) }}>
                          <option value>Select Status...</option>
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="post-create">
                    <div className="container-fluid">
                      <div className="row no-gutters">
                        <div className="col-md-8">
                          <div className="card mb-3">
                            <div className="card-body p-0">
                              <hr />
                              <div className="row px-3">
                                {this.state.itemFiles.length > 0
                                  ? this.state.itemFiles.map((data, i) => {
                                    return (
                                      <div className="col-md-3 mb-3" key={i}>
                                        <button type="button" className="btn btn-sm btn-danger btn-delete-icon" onClick={() => this.handleMediaDelete(i)}>
                                          <i className="fa fa-close" />
                                        </button>
                                        <img className="create-image-post" src={data.url} alt="" width="200" height="200" />
                                      </div>
                                    )
                                  }) : null}
                              </div>
                              <div className="row no-gutters justify-content-between px-3 pb-3">
                                <div className="col">
                                  <button className="btn btn-light btn-sm bg-green rounded-capsule shadow-none d-inline-flex align-items-center fs--1 ml-1 mb-0" type="button">
                                    <i className="fas fa-cloud-upload-alt upload-icon" />
                                    <span className="ml-1 d-none d-md-inline-block">Upload Images <span className='text-danger'>*</span></span>
                                    <input type="file" name="file" className="browse-input" multiple onChange={this.handleitemFiles} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                    </div>
                  </div>
                </div>
              </form>
              {/* Vndr Item Units Create Component */}
              <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Item Unit Details</Accordion.Header>
                  <Accordion.Body>
                    <div className='row'>
                      <VndrItemUnitsCreateComponent deleteItemUnit={this.deleteItemUnit} itemUnitsData={this.state.itemUnitsData} handleSubmit={this.handleSubmit} errorMessage={this.errorMessage} />
                      <div className="col-sm-3">
                        <div className='mb-1'>
                          <button type='button' className='btn btn-sm btn-primary' onClick={this.addUnitsRow}><i className="fa fa-plus"></i> Add </button>
                        </div>
                      </div>
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
              <div className="row mt-4 mx-2">
                <p className='text-danger'>{this.state.errorMsg}</p>
                <div className="col-md-1">
                  <button type="button" className="btn btn-outline-success" onClick={this.handleSubmit}>Create</button>
                </div>
              </div>
            </Offcanvas.Body>
          </Offcanvas>
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => {
  return {
    PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
  };
};

export default connect(mapStateToProps, mapDistachToProps)(VendorItemCreateComponent);

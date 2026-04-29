import React, { Component, StrictMode } from 'react';
import Creatable from 'react-select/creatable';
import { connect } from 'react-redux';
import axios from 'axios';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import localForage from '../../hooks/localForage';
import ItemSubCatageoryData from '../../../config/data/ItemSubCatageory.json';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import apiCall from '../../../config/apis.json';

class VndrItemsEditComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      id: props.data._id,
      vndrOrgsList: [],
      vendorOrg: props.data.vndrOrg,
      itemSection: props.data.vibagam,
      packType: props.data.isPackPremium == true ? 'Premium' : 'Regular',
      itemGroup: props.data.samuham,
      itemCategory: props.data.vargam,
      itemSubCategoryList: [],
      isDisable: false,
      itemSubCategory: props.data.upaVargam,
      madeCountry: props.data.madeCountry,
      mainHeadQuarters: props.data.hqMain,
      manufacturer: props.data.maker,
      brand: props.data.make,
      model: props.data.model,
      itemName: props.data.itemPeru,
      itemSearchData: [],
      oldSearchData: [],
      itemSearchDataValue: '',
      itemCommonName: props.data.icn,
      status: props.data.hoda,
      filesData: props.filesData,
      oldFilesData: props.filesData,
      updateItemFiles: [],
      deletedFiles: [],
      mediaSize: 0,
      errorMsg: '',
      accesstoken: ''
    }
  }

  async componentDidMount() {
    this.getVndrOrgList();
    const accesstoken = await localForage.getItem('accesstoken');
    this.setState({ accesstoken: accesstoken.value })
    this.setStateData();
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

  setStateData = () => {
    const itemSubCategory = ItemSubCatageoryData[this.props.data.vargam];
    const itemSubCategoryList = itemSubCategory.length > 0 ? itemSubCategory : [];
    let itemSearchData = [];
    this.props.data.itemSearch.map(item => { itemSearchData.push({ 'label': item, 'value': item }) });
    this.setState({ itemSubCategoryList, itemSearchData, oldSearchData: itemSearchData })

  }
  handleChangeItemCateogory = (e) => {
    const itemSubCategoryData = ItemSubCatageoryData[e.target.value];
    const itemSubCategoryList = itemSubCategoryData.length > 0 ? itemSubCategoryData : [];
    const isDisable = itemSubCategoryList.length > 0 ? false : true;
    this.setState({ itemCategory: e.target.value, errorMsg: '', itemSubCategoryList, isDisable })
  }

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
          path: URL.createObjectURL(files[i])
        }
        mediaSize = mediaSize + files[i].size;
        dulpicateMediaArray.push(selectedMedia);
        updateItemFiles.push(files[i])
      } 
      this.setState({
        filesData: this.state.filesData.concat(dulpicateMediaArray),
        updateItemFiles: this.state.updateItemFiles.concat(updateItemFiles),
        mediaSize: mediaSize,
        errorMsg: ''
      })
    }
  }

  handleMediaDelete = (index, data) => {
    let filesData = this.state.filesData;
    let oldFilesData = this.state.oldFilesData;
    let updateItemFiles = this.state.updateItemFiles;
    let deletedFiles = [...this.state.deletedFiles]
    if (oldFilesData.length > 1 && index >= 0) {
      oldFilesData.splice(index, 1);
      filesData.splice(index, 1);
      updateItemFiles.splice(index, 1);
      deletedFiles.push(data._id);
      this.setState({ filesData, updateItemFiles, deletedFiles: data._id ? deletedFiles : [] })
    }
  }

  errorMessage = () => {
    this.setState({ errorMsg: '' })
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

  handleSubmit = () => {
    const { vndrOrgsList, vendorOrg, itemSection, itemGroup, itemCategory, itemSubCategory, madeCountry, mainHeadQuarters, manufacturer, brand, model, itemName, status, updateItemFiles, itemCommonName, itemSearchData, filesData, packType } = this.state;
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
    } else if (filesData.length == 0) {
      this.setState({ errorMsg: "Atleast One Image is required" });
    } else {
      const vendorOrgData = vndrOrgsList.length > 0 && vndrOrgsList.filter(item => item._id == vendorOrg);
      const itemSearch = itemSearchData.map(item => item.value);

      const fileData = this.state.filesData.filter(item => item.path === this.props.data.filePath);
      const data2 = this.state.oldFilesData.filter(item => item.path !== this.props.data.filePath);
      const data3 =  data2.filter(item => item.fRakam.includes("image"));
      const filePath = fileData.length > 0 ? this.props.data.filePath : data3[0].path
      
      const reqBody = {
        id: this.props.data._id,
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
        deletedFiles: this.state.deletedFiles,
        filePath
      }
      const oldItemSearch = this.state.oldSearchData.map(item => item.value);

      const intialData = {
        id: this.props.data._id,
        vendorOrgId: this.props.data.vndrOrg,
        vendorOrgName: this.props.data.voName,
        vendorOrgCode: this.props.data.voCode,
        vendorOrgContract: this.props.data.voc,
        vendorOrgContractCode: this.props.data.vocCode,
        itemSection: this.props.data.vibagam,
        packType: this.props.data.isPackPremium == true ? 'Premium' : 'Regular',
        itemGroup: this.props.data.samuham,
        itemCategory: this.props.data.vargam,
        itemSubCategory: this.props.data.upaVargam,
        madeCountry: this.props.data.madeCountry,
        mainHeadQuarters: this.props.data.hqMain,
        manufacturer: this.props.data.maker,
        brand: this.props.data.make,
        model: this.props.data.model,
        itemName: this.props.data.itemPeru,
        itemSearch: oldItemSearch,
        status: this.props.data.hoda,
        itemCommonName: this.props.data.icn,
        deletedFiles: this.state.deletedFiles,
        filePath: this.props.data.filePath
      }
      var data = new FormData();
      var x;
      for (x = 0; x < this.state.updateItemFiles.length; x++) {
        data.append('fileUploads', this.state.updateItemFiles[x]);
      }
      data.append('itemData', JSON.stringify(reqBody));
      let kmvadatoken = this.state.accesstoken
      const headers = { headers: { kmvadatoken } };
      if (JSON.stringify(reqBody) !== JSON.stringify(intialData) || this.state.updateItemFiles.length > 0 || this.state.deletedFiles.length > 0) {
        axios.put(apiCall.putVndrOrgItemUpdateAPI, data, headers)
          .then((res) => {
            if (res.data.status == '200') {
              this.props.onClose();
              this.props.viewApiCall();
              this.props.handleListApiCall();
            } else {
              // toast.error('Vendor Item Edit Failed');
            }
          }).catch((err) => {
          });
      } else {
        alert("there are no changes")
        // toast.warn('There are no changes');
      }

    }
  }
  render() {
    const { vndrOrgsList, vendorOrg, itemSection, itemGroup, itemCategory, itemSubCategoryList, isDisable, itemSubCategory, madeCountry, mainHeadQuarters, manufacturer, brand, model, itemName, status, itemCommonName, packType } = this.state;
    return (
      <div>
        <Modal show={this.props.show} onHide={this.props.onClose} className='modal-xl'>
          <Modal.Header closeButton>
            <Modal.Title>Item Edit</Modal.Title>
          </Modal.Header>
          <Modal.Body>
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
                              {this.state.filesData.length > 0
                                ? this.state.filesData.map((data, i) => {
                                  return (
                                    <div className="col-md-3 mb-3" key={i}>
                                      <button type="button" className="btn btn-sm btn-danger btn-delete-icon" onClick={() => this.handleMediaDelete(i, data)}>
                                        <i className="fa fa-close" />
                                      </button>
                                      <img className="create-image-post" src={data.path} alt="" width="190" height="200" />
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
            <p className='text-danger' m-2>{this.state.errorMsg}</p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="danger" onClick={this.props.onClose}>
              Close
            </Button>
            <Button variant="success" onClick={this.handleSubmit}>
              Update
            </Button>
          </Modal.Footer>
        </Modal>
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

export default connect(mapStateToProps, mapDistachToProps)(VndrItemsEditComponent);
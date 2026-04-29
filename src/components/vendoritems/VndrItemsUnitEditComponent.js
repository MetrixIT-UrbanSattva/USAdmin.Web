import React, { Component } from 'react';
import { connect } from 'react-redux';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import { PutVndrItemUnitUpdate } from '../../actions/vendorItems/VendorItemsActions';

class VndrItemsUnitEditComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      id: props.data._id,
      unit: props.data.unit,
      unitQty: props.data.uQty,
      mrp: props.data.iMrp,
      itemSellingPrice: props.data.isPrice,
      skuNumber: props.data.iSkuNum,
      custStatus: props.data.custHoda,
      vndrStatus: props.data.voHoda,
      minQty: props.data.minQty,
      maxQty: props.data.maxQty,
      volume: props.data.volume,
      gst: props.data.iGst,
      itemWeight: props.data.itWeight,
      discountAmount: props.data.isda,
      discountPercent: props.data.isdp,
      errorMsg: ''
    }
  }

  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }
  handleMrpChange = (e) => {
    const discountAmount = e.target.value !== '' ? (e.target.value - this.state.itemSellingPrice) : '';
    const discountP = e.target.value !== '' ? (discountAmount / this.state.itemSellingPrice) * 100 : '';
    const discountPercent = e.target.value !== '' ? parseFloat(discountP).toFixed(2) : ''
    this.setState({ mrp: e.target.value, errorMsg: '', discountAmount, discountPercent })
  }
  handleSellingPriceChange = (e) => {
    const discountAmount = e.target.value !== '' ? (this.state.mrp - e.target.value) : '';
    const discountP = e.target.value !== '' ? (discountAmount / this.state.mrp) * 100 : '';
    const discountPercent = e.target.value !== '' ? parseFloat(discountP).toFixed(2) : ''
    this.setState({ itemSellingPrice: e.target.value, errorMsg: '', discountAmount, discountPercent })
  }
  handleSubmit = () => {
    const { id, unit, unitQty, mrp, itemSellingPrice, skuNumber, minQty, maxQty, volume, gst, itemWeight, custStatus, vndrStatus, discountAmount, discountPercent } = this.state;
    if (!unit) {
      this.setState({ errorMsg: 'Unit is required' });
    } else if (!unitQty) {
      this.setState({ errorMsg: 'Unit quantity is required ' });
    } else if (Number(unitQty <= 0)) {
      this.setState({ errorMsg: 'Unit quantity should not be less than 1' });
    } else if (!skuNumber) {
      this.setState({ errorMsg: 'Sku Number is required' });
    } else if (!mrp) {
      this.setState({ errorMsg: 'Mrp is required' });
    } else if (mrp <= 0) {
      this.setState({ errorMsg: 'Mrp should not be less than 1' });
    } else if (itemSellingPrice === '') {
      this.setState({ errorMsg: 'Selling Price is required' });
    } else if (Number(itemSellingPrice < 0)) {
      this.setState({ errorMsg: 'Selling Price should not be less than 0' });
    } else if (Number(itemSellingPrice) > Number(mrp)) {
      this.setState({ errorMsg: 'Selling Price should be less than or equal to Mrp' });
    } else if (!custStatus) {
      this.setState({ errorMsg: 'Customer Status is required' });
    } else {
      let unitsData = this.props.totalUnitsData.filter(item => item._id !== this.props.data._id);
      let newUnitData = { _id: id, units: unitQty + unit, isPrice: Number(itemSellingPrice) }
      const totalUnitsData = [...unitsData, newUnitData];
      const allData = this.setAllData(totalUnitsData);
      let initialData = {
        unit: this.props.data.unit,
        unitQty: this.props.data.uQty,
        mrp: this.props.data.iMrp,
        itemSellingPrice: this.props.data.isPrice,
        skuNumber: this.props.data.iSkuNum,
        custStatus: this.props.data.custHoda,
        vndrStatus: this.props.data.voHoda,
        minQty: this.props.data.minQty,
        maxQty: this.props.data.maxQty,
        volume: this.props.data.volume,
        gst: this.props.data.iGst,
        itemWeight: this.props.data.itWeight,
        discountAmount: this.props.data.isda,
        discountPercent: this.props.data.isdp,
      }
      const updatedData = { unit, unitQty, mrp, itemSellingPrice, skuNumber, custStatus, vndrStatus, minQty, maxQty, volume, gst, itemWeight, discountAmount, discountPercent };
      const reqBody = {
        id,
        ...updatedData,
        allData
      }
      if (JSON.stringify(initialData) !== JSON.stringify(updatedData)) {
        this.props.PutVndrItemUnitUpdate(reqBody, (resObj) => {
          if (resObj.status == '200') {
            this.props.close();
            this.props.viewApiCall();
          } else {
          }
        });
      } else {
        alert("no changes")
      }
    }
  }
  setAllData = (itemUnitsData) => {
    const data = [];
    itemUnitsData.map((item, index) => {
      data.push({
        _id: item._id,
        units: item.units,
        isPrice: item.isPrice
      });
    });
    return data;
  }
  render() {
    const { unit, unitQty, mrp, itemSellingPrice, skuNumber, minQty, maxQty, volume, gst, itemWeight, custStatus, vndrStatus, discountAmount, discountPercent } = this.state
    return (
      <div>
        <Modal show={this.props.show} onHide={this.props.close} className='modal-lg'>
          <Modal.Header closeButton>
            <Modal.Title>Unit Edit</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className='row'>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Unit <span className='text-danger'>*</span></label>
                  <select className='form-control' value={unit} onChange={(e) => this.setState({ unit: e.target.value, errorMsg: '' })}>
                    <option value=''>Select</option>
                    <option value='g'>g</option>
                    <option value='Kg'>Kg</option>
                    <option value='l'>L</option>
                    <option value='ml'>ml</option>
                    <option value='Pcs'>Pcs</option>
                  </select>
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Unit Quantity <span className='text-danger'>*</span></label>
                  <input type='text' value={unitQty} className='form-control' placeholder='Enter Unit Quantity' onKeyPress={this.handleNumerical} onChange={(e) => this.setState({ unitQty: e.target.value, errorMsg: '' })} />
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Sku Number <span className='text-danger'>*</span></label>
                  <input type='text' value={skuNumber} className='form-control' placeholder='Enter Sku Number' onChange={(e) => this.setState({ skuNumber: e.target.value, errorMsg: '' })} />
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>GST %</label>
                  <select className='form-control' value={gst} onChange={(e) => this.setState({ gst: e.target.value })}>
                    <option value=''>Select GST%</option>
                    <option value='0'>0%</option>
                    <option value='5'>5%</option>
                    <option value='12'>12%</option>
                    <option value='18'>18%</option>
                    <option value='28'>28%</option>
                  </select>
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Min Qty </label>
                  <input type='text' value={minQty} className='form-control' placeholder='Enter Min Qauntity' onKeyPress={this.handleNumerical} onChange={(e) => this.setState({ minQty: e.target.value })} />
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Max Qty </label>
                  <input type='text' value={maxQty} className='form-control' placeholder='Enter Max Qauntity' onKeyPress={this.handleNumerical} onChange={(e) => this.setState({ maxQty: e.target.value })} />
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>MRP <span className='text-danger'>*</span></label>
                  <input type='text' value={mrp} className='form-control' placeholder='Enter Mrp' onKeyPress={this.handleNumerical} onChange={this.handleMrpChange} />
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Selling Price <span className='text-danger'>*</span></label>
                  <input type='text' value={itemSellingPrice} className='form-control' placeholder='Enter Selling Price' onKeyPress={this.handleNumerical} onChange={this.handleSellingPriceChange} />
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Discount Amount</label>
                  <input type='text' disabled value={discountAmount} placeholder='Enter Discount Amount' className='form-control' />
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Discount Percent</label>
                  <input type='text' disabled value={discountPercent} placeholder='Enter Discount Percent' className='form-control' />
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Customer Status <span className='text-danger'>*</span></label>
                  <select className='form-control' value={custStatus} onChange={(e) => this.setState({ custStatus: e.target.value, errorMsg: '' })}>
                    <option value=''>Select Status</option>
                    <option value='Active'>Active</option>
                    <option value='Inactive'>Inactive</option>
                  </select>
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Vendor Status</label>
                  <select className='form-control' value={vndrStatus} onChange={(e) => this.setState({ vndrStatus: e.target.value })}>
                    <option value=''>Select Status</option>
                    <option value='Active'>Active</option>
                    <option value='Inactive'>Inactive</option>
                  </select>
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Volume</label>
                  <input type='text' value={volume} className='form-control' placeholder='Enter Volume' onKeyPress={this.handleNumerical} onChange={(e) => this.setState({ volume: e.target.value })} />
                </div>
              </div>
              <div className='col-sm-2'>
                <div className='mb-3'>
                  <label className='form-label'>Item Weight</label>
                  <input type='text' value={itemWeight} className='form-control' placeholder='Enter Weight' onKeyPress={this.handleNumerical} onChange={(e) => this.setState({ itemWeight: e.target.value })} />
                </div>
              </div>
            </div>
            <p className='text-danger'>{this.state.errorMsg}</p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="danger" onClick={this.props.close}>
              Cancel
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
    PutVndrItemUnitUpdate: (body, cb) => dispatch(PutVndrItemUnitUpdate(body, cb)),
  };
};

export default connect(mapStateToProps, mapDistachToProps)(VndrItemsUnitEditComponent);

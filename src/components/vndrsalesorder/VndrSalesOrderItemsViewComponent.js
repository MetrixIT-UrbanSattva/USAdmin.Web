/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react'
import { connect } from 'react-redux';

import { GetVndrSalesOrderItemsView, vndrSalesOrderStatusPackUpdate } from '../../actions/vndrsalesorder/VndrSalesOrderAction'

class VndrSalesOrderItemsViewComponent extends Component {

  constructor(props) {
    super(props);
    this.state = {
      sOItemsData: [],
      statusModal: false,
      data: [],
      so: '',

    }
  }
  componentDidMount = () => {
    const id = this.props.itemData.soGrpCode
    this.props.GetVndrSalesOrderItemsView(id, (resObj) => {
      if (resObj && resObj.status == '200') {
        const sOItemsData = resObj.resData.result;
        this.setState({ sOItemsData })
      }
    })
  }

  changeStatus = (data, status) => {
    this.setState({ data })
    const soItems = data.map(item => item.soiGrpCode)
    const reqBody = {
      soItemsData: soItems,
      soGrpCode: this.props.itemData.soGrpCode,
      status
    }
    this.props.vndrSalesOrderStatusPackUpdate(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.props.handleApiCall();
        this.props.handleClose();
        this.props.setStateData({ show: false })
      } else {
        alert("Status Update Failed")
      }
    });

  }


  render() {
    return (
      <div>
        <div className='row mb-3'>
          <div className='col-sm-12 col-md-06'>
            <div className='table-rasponsive'>
              <table className='table'>
                <thead>
                  <tr>
                    <th scope='col'>Item </th>
                    <th scope='col'>Branch</th>
                    <th scope='col'>Ware House</th>
                    <th scope='col'>Status</th>
                    <th scope='col'>Quantity</th>
                    <th scope='col'>Total Amount</th>
                    <th scope='col'>Discount Amount</th>
                    <th scope='col'>Net Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {this.state.sOItemsData && this.state.sOItemsData.map((list, index) => {
                    return (
                      <tr key={index}>
                        <td>{list.itemPeru} <br /> {list.iSkuNum} <br /> {list.iHsnNum} <br /> {list.icNum} <br />  {list.units}</td>
                        <td>{list.saka}</td>
                        <td>{list.giddangi}</td>
                        <td>{list.soItemHoda}</td>
                        <td>{list.iQty}</td>
                        <td>{list.totalAmt}</td>
                        <td>{(list.totalAmt) - (list.netAmt)}</td>
                        <td>{list.netAmt}</td>
                      </tr>
                    )
                  })}
                </tbody>
                <div className="text-center" >
                  {this.props.itemData.soGrpHoda == 'Confirmed' && <button className="btn btn-success m-2" onClick={() => this.changeStatus(this.state.sOItemsData, 'Packed')} value="Confirmed">Packed</button>}
                  {this.props.itemData.soGrpHoda == 'Packed' && <button className="btn btn-success m-2" onClick={() => this.changeStatus(this.state.sOItemsData, 'Shipped')} value="Packed" >Shipped</button>}
                  {this.props.itemData.soGrpHoda == 'Shipped' && <button className="btn btn-success m-2" onClick={() => this.changeStatus(this.state.sOItemsData, 'Dispatched')} value="Shipped" >Dispatched</button>}
                  {this.props.itemData.soGrpHoda == 'Dispatched' && <button className="btn btn-success m-2" onClick={() => this.changeStatus(this.state.sOItemsData, 'On The Way')} value="Dispatched" >On The Way</button>}
                  {this.props.itemData.soGrpHoda == 'On The Way' && <button className="btn btn-success m-2" onClick={() => this.changeStatus(this.state.sOItemsData, 'Delivered')} value="Dispatched" >Delivered</button>}
                  <button className="btn btn-warning m-2" onClick={() => this.changeStatus(this.state.sOItemsData, 'Rejected')} value="Dispatched" >Rejected</button>
                  <button className="btn btn-danger m-2" onClick={() => this.changeStatus(this.state.sOItemsData, 'Cancelled')} value="Dispatched" >Cancelled</button>
                  <button className="btn btn-secondary m-2" onClick={this.props.handleClose} >Close</button>
                </div>
              </table>


            </div>
          </div>
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  GetVndrSalesOrderItemsView: (body, callback) => dispatch(GetVndrSalesOrderItemsView(body, callback)),
  vndrSalesOrderStatusPackUpdate: (body, callback) => dispatch(vndrSalesOrderStatusPackUpdate(body, callback)),
});

export default connect(mapStateToProps, mapDistachToProps)(VndrSalesOrderItemsViewComponent);

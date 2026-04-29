/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react'
import { connect } from 'react-redux';
import Accordion from 'react-bootstrap/Accordion';

import { GetVoItemDetails } from '../../../actions/vendorItems/ItemDetailsActions';

class VndrItemDtlsViewComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activePage: 1,
      vendorItem: {},
      placement: 'end',
      id: props.id,
      about: ''
    }
  }
  async componentDidMount() {
    this.getVndrOrgList();
  };

  getVndrOrgList = async () => {
    const reqBody = {
      activePage: this.state.activePage,
      id: this.state.id
    }
    this.props.GetVoItemDetails(reqBody, async (resObj) => {
      if (resObj.status == '200') {
        var vendorItem = resObj.resData.result;
        vendorItem.about && await vendorItem.about.sort(this.sortOrder('seq'));
        vendorItem.techDtls && await vendorItem.techDtls.sort(this.sortOrder('seq'));
        vendorItem.points && await vendorItem.points.sort(this.sortOrder('seq'));
        this.setState({ vendorItem });
      } else {
        this.setState({ vendorItem: {} });
      }
    });
  }

  sortOrder(prop) {
    return function(a, b) {
      if (a[prop] > b[prop]) {
        return 1;
      } else if (a[prop] < b[prop]) {
        return -1;
      }
      return 0;
    }
  }

  render() {
    return (
      <div>
        <form id='validation-form'>
          <div className='row'>
            <div className='col-12 mb-3'>
              <label>Vendor Organisation Name</label> : {this.state.vendorItem.voName}<br />
              <label>Vendor Organisation Code</label> : {this.state.vendorItem.voCode}<br />
            </div>
            <Accordion defaultActiveKey='0'>
              <Accordion.Item eventKey='1'>
                <Accordion.Header>About</Accordion.Header>
                <Accordion.Body>
                  <div className='row'>
                    <div className='col-sm-12'>
                      {this.state.vendorItem.about && this.state.vendorItem.about.map((list, index) => {
                        return (
                          <div className='col-12 mb-3' key={index}>
                            {list.title && <strong>{list.title} <br /></strong>}
                            {list.desc}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
            <Accordion defaultActiveKey='0'>
              <Accordion.Item eventKey='1'>
                <Accordion.Header>TechDetails</Accordion.Header>
                <Accordion.Body>
                  <div className='row'>
                    <div className='col-sm-12'>
                      {this.state.vendorItem.techDtls && this.state.vendorItem.techDtls.map((list, index) => {
                        return (
                          <div className='col-12 mb-3 '>
                            {list.label} : {list.value}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
            <Accordion defaultActiveKey='0'>
              <Accordion.Item eventKey='1'>
                <Accordion.Header>Points</Accordion.Header>
                <Accordion.Body>
                  <div className='row'>
                    <div className='col-sm-12'>
                      {this.state.vendorItem.points && this.state.vendorItem.points.map((list, index) => {
                        return (
                          <div className='col-12 mb-3 '>
                            <span>{list.point}</span><br />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </form>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  GetVoItemDetails: (body, cb) => dispatch(GetVoItemDetails(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VndrItemDtlsViewComponent);

/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";
import Table from 'react-bootstrap/Table';

import productImg from '../../assets/img/photos/product.jpg'

class MyViewedProductsComponent extends React.Component {

    constructor() {
        super();
        this.state = {


        }
    }






    render() {
        return (
            <div>
                <div className="card-header">
                    <div className="card-actions float-end">
                        <div className="dropdown position-relative">
                            <a href="#" data-bs-toggle="dropdown" data-bs-display="static">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="feather feather-more-horizontal align-middle"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
                            </a>

                            <div className="dropdown-menu dropdown-menu-end">
                                <a className="dropdown-item" href="#">Action</a>
                                <a className="dropdown-item" href="#">Another action</a>
                                <a className="dropdown-item" href="#">Something else here</a>
                            </div>
                        </div>
                    </div>
                    <h5 className="card-title mb-0">My Viewed Products</h5>
                </div>
                <div className="card-body py-4">

                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th></th>
                                <th>Product Title</th>
                                <th>Product Sub Category</th>
                                <th>Brand</th>
                                <th>Vendor</th>
                                <th>Manufacturer</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td><img src={productImg} alt="Stacie Hall" className="img-fluid rounded-circle mb-2" width="50" height="50" /></td>
                                <td>sacasdsaasd</td>
                                <td>sadasdasdasd</td>
                                <td>sadasdasd</td>
                                <td>Verayya</td>
                                <td>Veera Simha Reddy</td>
                                <td>1000</td>
                                <td>
                                    <div className='d-flex'>
                                        <a className="me-2"><i className='me-2 fa fa-fw fa-shopping-cart'></i>Move To Cart</a>
                                        <a className="me-2"><i className='me-2 fa fa-fw fa-shopping-cart'></i>Remove</a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td><img src={productImg} alt="Stacie Hall" className="img-fluid rounded-circle mb-2" width="50" height="50" /></td>
                                <td>sacasdsaasd</td>
                                <td>sadasdasdasd</td>
                                <td>sadasdasd</td>
                                <td>Verayya</td>
                                <td>Veera Simha Reddy</td>
                                <td>1000</td>
                                <td>
                                    <div className='d-flex'>
                                        <a className="me-2"><i className='me-2 fa fa-fw fa-shopping-cart'></i>Move To Cart</a>
                                        <a className="me-2"><i className='me-2 fa fa-fw fa-shopping-cart'></i>Remove</a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td><img src={productImg} alt="Stacie Hall" className="img-fluid rounded-circle mb-2" width="50" height="50" /></td>
                                <td>sacasdsaasd</td>
                                <td>sadasdasdasd</td>
                                <td>sadasdasd</td>
                                <td>Verayya</td>
                                <td>Veera Simha Reddy</td>
                                <td>1000</td>
                                <td>
                                    <div className='d-flex'>
                                        <a className="me-2"><i className='me-2 fa fa-fw fa-shopping-cart'></i>Move To Cart</a>
                                        <a className="me-2"><i className='me-2 fa fa-fw fa-shopping-cart'></i>Remove</a>
                                    </div>
                                </td>
                            </tr>

                        </tbody>
                    </Table>

                </div>
            </div>
        );
    }

}


export default MyViewedProductsComponent;
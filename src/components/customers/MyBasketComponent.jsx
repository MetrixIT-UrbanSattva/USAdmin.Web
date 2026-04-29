/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";


class MyBasketComponent extends React.Component {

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
                    <h5 className="card-title mb-0">My Basket</h5>
                </div>
                <div className="card-body py-4">
                    <p>No Data</p>
                </div>
            </div>
        );
    }

}


export default MyBasketComponent;
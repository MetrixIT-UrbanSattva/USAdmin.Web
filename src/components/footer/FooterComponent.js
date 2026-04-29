/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';

class FooterComponent extends React.Component {

  render() {
    return (
      <footer className='footer'>
        <div className='container-fluid'>
          <div className='row text-muted'>
            <div className='col-6 text-start'>
              <ul className='list-inline'>
                <li className='list-inline-item'>
                  <a className='text-muted' href='#'>Support</a>
                </li>
                <li className='list-inline-item'>
                  <a className='text-muted' href='#'>Help Center</a>
                </li>
                <li className='list-inline-item'>
                  <a className='text-muted' href='#'>Privacy</a>
                </li>
                <li className='list-inline-item'>
                  <a className='text-muted' href='#'>Terms of Service</a>
                </li>
              </ul>
            </div>
            <div className='col-6 text-end'>
              <p className='mb-0'>
                &copy; 2022 - <span className='text-muted'>Ubrban Sattva Admin</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    );
  }
}

export default FooterComponent;

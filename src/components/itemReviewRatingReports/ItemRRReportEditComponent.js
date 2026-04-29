/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react'

class ItemRRReportEditComponent extends Component {

  render() {
    const { reportMsg, selectedOption } = this.props.state;
    const { reportChange, setStateData } = this.props;
    return (
      <div>
        <form id='validation-form'>
          <div className='row'>
            <div className='col-6'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">Reported Type<span className='text-danger'>*</span></label>
                <div className='card-body mx-5'>
                  <div className='row justify-content-center'>
                    <div className='form-check mb-2'>
                      <input className='form-check-input' type='radio' name='flexRadioDefault' value='Sexual content' checked={selectedOption === 'Sexual content'} onChange={() => reportChange('Sexual content')} />
                      <label className='form-check-label' for='flexRadioDefault1'>
                        Sexual content
                      </label>
                    </div>
                    <div className='form-check mb-2'>
                      <input className='form-check-input' type='radio' name='flexRadioDefault' value='Violent or repulsive content' checked={selectedOption === 'Violent or repulsive content'} onChange={() => reportChange('Violent or repulsive content')} />
                      <label className='form-check-label' for='flexRadioDefault1'>
                        Violent or repulsive content
                      </label>
                    </div>
                    <div className='form-check mb-2'>
                      <input className='form-check-input' type='radio' name='flexRadioDefault' value='Hateful or abusive content' checked={selectedOption === 'Hateful or abusive content'} onChange={() => reportChange('Hateful or abusive content')} />
                      <label className='form-check-label' for='flexRadioDefault1'>
                        Hateful or abusive content
                      </label>
                    </div>
                    <div className='form-check mb-2'>
                      <input className='form-check-input' type='radio' name='flexRadioDefault' value='Harmful or dangerous acts' checked={selectedOption === 'Harmful or dangerous acts'} onChange={() => reportChange('Harmful or dangerous acts')} />
                      <label className='form-check-label' for='flexRadioDefault1'>
                        Harmful or dangerous acts
                      </label>
                    </div>
                    <div className='form-check mb-2'>
                      <input className='form-check-input' type='radio' name='flexRadioDefault' value='Child abuse' checked={selectedOption === 'Child abuse'} onChange={() => reportChange('Child abuse')} />
                      <label className='form-check-label' for='flexRadioDefault1'>
                        Child abuse
                      </label>
                    </div>
                    <div className='form-check mb-2'>
                      <input className='form-check-input' type='radio' name='flexRadioDefault' value='Spam or misleading' checked={selectedOption === 'Spam or misleading'} onChange={() => reportChange('Spam or misleading')} />
                      <label className='form-check-label' for='flexRadioDefault1'>
                        Spam or misleading
                      </label>
                    </div>
                    <div className='form-check mb-2'>
                      <input className='form-check-input' type='radio' name='flexRadioDefault' value='Infringes my rights' checked={selectedOption === 'Infringes my rights'} onChange={() => reportChange('Infringes my rights')} />
                      <label className='form-check-label' for='flexRadioDefault1'>
                        Infringes my rights
                      </label>
                    </div>
                    <div className='form-check mb-2'>
                      <input className='form-check-input' type='radio' name='flexRadioDefault' value='Captions issue' checked={selectedOption === 'Captions issue'} onChange={() => reportChange('Captions issue')} />
                      <label className='form-check-label' for='flexRadioDefault1'>
                        Captions issue
                      </label>
                    </div>
                  </div>
                </div>
                <div className='mb-3 mx-5'>
                  <textarea type='text' className='form-control' placeholder='Type here' value={reportMsg} onChange={(e) => setStateData({ reportMsg: e.target.value })} />
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    )
  }
}

export default ItemRRReportEditComponent
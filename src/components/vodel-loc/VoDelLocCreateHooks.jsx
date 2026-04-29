/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

const handleAddLoc = async (locType, countryData, stateData, sData, distictData, dData, pincodeData, cb) => {
  switch (locType) {
    case 'All Over Country':
      await validateCountryData(countryData, cdVal => {
        if (cdVal.flag) {                                 
          const cData = [{ index: Math.random(), locName: '', country: '', countryCode: '', status: '' }];
          const cdArr = [...countryData, ...cData];
          cb({countryData: cdArr});
        } else {
          cb({errMessage: cdVal.errMsg});
        }
      });
      break;
    case 'All Over State':
      await validateStateData(stateData, sdVal => {
        if (sdVal.flag) {
          const sd = { index: Math.random(), locName: '', country: '', countryCode: '', state: '', stateCode: '', status: '' };
          const stData = [{ ...sd, states: [] }];
          const sdArr = [...stateData, ...stData];
          const std = [sd];
          const stArr = [...sData, ...std];
          cb ({ stateData: sdArr, sData: stArr });
        } else {
          cb ({ errMessage: sdVal.errMsg });
        }
      });
      break;
    case 'All Over District':
    case 'All Over City':
      await validateDistrictData(distictData, ddVal => {
        if (ddVal.flag) {
          const dd = { index: Math.random(), locName: '', country: '', countryCode: '', state: '', stateCode: '', district: '', districtCode: '', status: '' }
          const dtData = [{ ...dd, states: [], dists: [] }];
          const ddArr = [...distictData, ...dtData];
          const dtd = [dd];
          const dtArr = [...dData, ...dtd];
          cb ({ distictData: ddArr, dData: dtArr });
        } else {
          cb ({ errMessage: ddVal.errMsg });
        }
      });
      break;
    case 'All Over Zip':
    case 'All Over Pincode':
      await validatePincodeData(pincodeData, pdVal => {
        if (pdVal.flag) {
          const pData = [{ index: Math.random(), locName: '', country: '', countryCode: '', pincode: '', status: '' }];
          const pdArr = [...pincodeData, ...pData];
          cb ({ pincodeData: pdArr });
        } else {
          cb ({ errMessage: pdVal.errMsg });
        }
      });
      break;
  }
}

const validateCountryData = async(countryData, cb) => {
  await countryData.forEach((cData, index) => {
    if (!cData.country) {
      cb({ flag: false, errMsg: 'Country is required - @Position: ' + (index + 1) });
    } else if (!cData.locName) {
      cb({ flag: false, errMsg: 'Location Name is required - @Position: ' + (index + 1) });
    } else if (!cData.status) {
      cb({ flag: false, errMsg: 'Location Status is required - @Position: ' + (index + 1) });
    } else if (index == (countryData.length - 1)) {
      cb({ flag: true, errMsg: '' });
    }
  });
}

const  validateStateData = async (stateData, sd) => {
  await stateData.forEach((sData, index) => {
    if (!sData.country) {
      sd({ flag: false, errMsg: 'Country is required - @Position: ' + (index + 1) });
    } else if (!sData.state) {
      sd({ flag: false, errMsg: 'State is required - @Position: ' + (index + 1) })
    } else if (!sData.locName) {
      sd({ flag: false, errMsg: 'Location Name is required - @Position: ' + (index + 1) });
    } else if (!sData.status) {
      sd({ flag: false, errMsg: 'Location Status is required - @Position: ' + (index + 1) });
    } else if (index == (stateData.length - 1)) {
      sd({ flag: true, errMsg: '' });
    }
  });
}

const validateDistrictData = async (distictData, dd) => {
  await distictData.forEach((dData, index) => {
    if (!dData.country) {
      dd({ flag: false, errMsg: 'Country is required - @Position: ' + (index + 1) });
    } else if (!dData.state) {
      dd({ flag: false, errMsg: 'State is required - @Position: ' + (index + 1) })
    } else if (!dData.district) {
      dd({ flag: false, errMsg: 'District is required - @Position: ' + (index + 1) })
    } else if (!dData.locName) {
      dd({ flag: false, errMsg: 'Location Name is required - @Position: ' + (index + 1) });
    } else if (!dData.status) {
      dd({ flag: false, errMsg: 'Location Status is required - @Position: ' + (index + 1) });
    } else if (index == (distictData.length - 1)) {
      dd({ flag: true, errMsg: '' });
    }
  });
}

const validatePincodeData = async (pincodeData, pd) => {
  await pincodeData.forEach((pData, index) => {
    if (!pData.country) {
      pd({ flag: false, errMsg: 'Country is required - @Position: ' + (index + 1) });
    } else if (!pData.pincode) {
      pd({ flag: false, errMsg: 'Pincode is required - @Position: ' + (index + 1) })
    } else if (!pData.locName) {
      pd({ flag: false, errMsg: 'Location Name is required - @Position: ' + (index + 1) });
    } else if (!pData.status) {
      pd({ flag: false, errMsg: 'Location Status is required - @Position: ' + (index + 1) });
    } else if (index == (pincodeData.length - 1)) {
      pd({ flag: true, errMsg: '' });
    }
  });
}

export {handleAddLoc, validateCountryData, validateStateData, validateDistrictData, validatePincodeData};

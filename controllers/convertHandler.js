function ConvertHandler() {

  this.getNum = function(input) {
    let result;
    const numPart = input.split(/[a-zA-Z]/)[0];
    if (!numPart) {
      result = 1;
    } else if ((numPart.match(/\//g) || []).length > 1) {
      result = 'invalid number';
    } else if (numPart.includes('/')) {
      const parts = numPart.split('/');
      result = parseFloat(parts[0]) / parseFloat(parts[1]);
    } else {
      result = parseFloat(numPart);
    }
    return result;
  };

  this.getUnit = function(input) {
    let result;
    const unitPart = input.replace(/[^a-zA-Z]/g, '').toLowerCase();
    const valid = ['gal', 'l', 'lbs', 'kg', 'mi', 'km'];
    if (!valid.includes(unitPart)) {
      result = 'invalid unit';
    } else if (unitPart === 'l') {
      result = 'L';
    } else {
      result = unitPart;
    }
    return result;
  };

  this.getReturnUnit = function(initUnit) {
    const map = { gal: 'L', L: 'gal', mi: 'km', km: 'mi', lbs: 'kg', kg: 'lbs' };
    return map[initUnit];
  };

  this.spellOutUnit = function(unit) {
    const map = { gal: 'gallons', L: 'liters', lbs: 'pounds', kg: 'kilograms', mi: 'miles', km: 'kilometers' };
    return map[unit];
  };

  this.convert = function(initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;
    switch (initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'L':
        result = initNum / galToL;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
    }
    return parseFloat(result.toFixed(5));
  };

  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };

}

module.exports = ConvertHandler;

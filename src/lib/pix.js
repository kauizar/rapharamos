export class Pix {
  constructor(pixKey, merchantName, merchantCity, txId, amount) {
    this.pixKey = pixKey.replace(/[^\w\d]/g, ''); // Remove formatting from key
    this.merchantName = this._normalizeText(merchantName, 25);
    this.merchantCity = this._normalizeText(merchantCity, 15);
    this.txId = txId || '***';
    this.amount = amount ? amount.toFixed(2) : null;
    
    this.ID_PAYLOAD_FORMAT_INDICATOR = '00';
    this.ID_POINT_OF_INITIATION_METHOD = '01';
    this.ID_MERCHANT_ACCOUNT_INFORMATION = '26';
    this.ID_MERCHANT_ACCOUNT_INFORMATION_GUI = '00';
    this.ID_MERCHANT_ACCOUNT_INFORMATION_KEY = '01';
    this.ID_MERCHANT_ACCOUNT_INFORMATION_DESCRIPTION = '02';
    this.ID_MERCHANT_CATEGORY_CODE = '52';
    this.ID_TRANSACTION_CURRENCY = '53';
    this.ID_TRANSACTION_AMOUNT = '54';
    this.ID_COUNTRY_CODE = '58';
    this.ID_MERCHANT_NAME = '59';
    this.ID_MERCHANT_CITY = '60';
    this.ID_ADDITIONAL_DATA_FIELD_TEMPLATE = '62';
    this.ID_ADDITIONAL_DATA_FIELD_TEMPLATE_TXID = '05';
    this.ID_CRC16 = '63';
  }

  _normalizeText(text, limit) {
    // Remove special chars and accents, keep alphanumeric and spaces
    const normalized = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return normalized.substring(0, limit);
  }

  _getValue(id, value) {
    const size = String(value.length).padStart(2, '0');
    return id + size + value;
  }

  _getMechantAccountInfo() {
    const gui = this._getValue(this.ID_MERCHANT_ACCOUNT_INFORMATION_GUI, 'br.gov.bcb.pix');
    const key = this._getValue(this.ID_MERCHANT_ACCOUNT_INFORMATION_KEY, this.pixKey);
    // Note: Description field is optional and often causes issues if not strictly formatted, omitting for better compatibility unless needed.
    return this._getValue(this.ID_MERCHANT_ACCOUNT_INFORMATION, gui + key);
  }

  _getAdditionalDataFieldTemplate() {
    const txid = this._getValue(this.ID_ADDITIONAL_DATA_FIELD_TEMPLATE_TXID, this.txId);
    return this._getValue(this.ID_ADDITIONAL_DATA_FIELD_TEMPLATE, txid);
  }

  getPayload() {
    let payload = this._getValue(this.ID_PAYLOAD_FORMAT_INDICATOR, '01') +
                  this._getValue(this.ID_POINT_OF_INITIATION_METHOD, '12') + // 12 = Static QR Code (usually better for printed/screen codes than blank)
                  this._getMechantAccountInfo() +
                  this._getValue(this.ID_MERCHANT_CATEGORY_CODE, '0000') +
                  this._getValue(this.ID_TRANSACTION_CURRENCY, '986'); // 986 = BRL

    if (this.amount) {
      payload += this._getValue(this.ID_TRANSACTION_AMOUNT, this.amount);
    }

    payload += this._getValue(this.ID_COUNTRY_CODE, 'BR') +
               this._getValue(this.ID_MERCHANT_NAME, this.merchantName) +
               this._getValue(this.ID_MERCHANT_CITY, this.merchantCity) +
               this._getAdditionalDataFieldTemplate();

    payload += this.ID_CRC16 + '04';

    payload += this._getCRC16(payload);

    return payload;
  }

  _getCRC16(payload) {
    let crc = 0xFFFF;
    const polynomial = 0x1021;

    for (let i = 0; i < payload.length; i++) {
      crc ^= payload.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        if ((crc & 0x8000) !== 0) {
          crc = (crc << 1) ^ polynomial;
        } else {
          crc = crc << 1;
        }
      }
    }

    return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
  }
}
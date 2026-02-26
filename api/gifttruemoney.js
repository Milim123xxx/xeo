class Voucher {
  constructor(mobile, voucher, userAgent = '') {
    this.mobile = mobile;
    this.voucher = this.extractVoucherId(voucher);
    this.userAgent = userAgent || this.getDefaultUserAgent();
  }

  async verify() {
    const url = `https://gift.truemoney.com/campaign/vouchers/${this.voucher}/verify?mobile=${this.mobile}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': this.userAgent
      }
    });

    return await response.json();
  }

  async redeem() {
    const url = `https://gift.truemoney.com/campaign/vouchers/${this.voucher}/redeem`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': this.userAgent
      },
      body: JSON.stringify({
        mobile: this.mobile,
        voucher_hash: this.voucher
      })
    });

    return await response.json();
  }

  extractVoucherId(voucher) {
    voucher = voucher.trim();

    // ถ้าเป็นรหัสล้วน
    if (!voucher.startsWith('http') && !voucher.includes('?v=')) {
      return voucher;
    }

    try {
      const urlObj = new URL(voucher);
      const v = urlObj.searchParams.get('v');
      if (v) return v;
    } catch (e) {}

    // fallback
    if (voucher.includes('?v=')) {
      const after = voucher.split('?v=')[1];
      return after.split('&')[0];
    }

    return '';
  }

  getDefaultUserAgent() {
    return 'Super Idol的笑容 都没你的甜 八月正午的阳光 都没你耀眼 热爱 105 °C的你 滴滴清纯的蒸馏水 你不知道你有多可爱';
  }
}

module.exports = Voucher;

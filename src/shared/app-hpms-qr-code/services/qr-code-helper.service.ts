import { Injectable } from '@angular/core';
import * as kjua from 'kjua-svg';

@Injectable({ providedIn: 'root' })
export class QrCodeHelperService {
  getQrCode(qrCodeContent: any, size = 900) {
    const qrCodeConfig = kjua({
      render: 'canvas',
      crisp: true,
      minVersion: 1,
      ecLevel: 'Q',
      size: size,
      ratio: undefined,
      fill: '#333',
      back: '#fff',
      text: qrCodeContent,
      rounded: 10,
      quiet: 2,
      mode: 'plain'
    });
    return qrCodeConfig;
  }
}

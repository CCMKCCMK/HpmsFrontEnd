import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';

@Component({
  selector: 'hpms-qr-code-generator',
  templateUrl: './hpms-qr-code-generator.component.html',
  styleUrls: ['./hpms-qr-code-generator.component.scss']
})
export class HpmsQrCodeGeneratorComponent implements AfterViewInit {
  render = 'svg';
  crisp = true;
  minVersion = 1;
  ecLevel = 'H';
  ratio = undefined;
  rounded = 0;
  quiet = 1;
  mSize = 30;
  mPosX = 50;
  mPosY = 50;
  mSize2 = 30;
  mPosX2 = 50;
  mPosY2 = 50;
  fontoutline = true;
  imageAsCode = false;
  imageText = '';
  imgNativeElement = undefined;
  @Input() size = 400;
  @Input() text = 'testdata';
  @Input() fill = '#333333'; //sets color for QR Code
  @Input() back = '#ffffff'; //QRCode back ground color
  @Input() mode = 'label';
  @Input() label = 'VIGO';
  @Input() fontcolor = '#333333'; //Sets Color label inside QR
  constructor() {}

  @ViewChild('imgBuffer')
  imageElement: ElementRef;

  ngAfterViewInit(): void {
    setTimeout(() => (this.imgNativeElement = this.imageElement.nativeElement), 500);
  }

  /**
   * Not perfect, I know
   * @param event
   */
  getFiles(event) {
    if (event.target.files.length > 0) {
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]); // read file as data url
      reader.onload = (event2: any) => {
        // called once readAsDataURL is completed
        this.imageElement.nativeElement.src = event2.target.result;
        this.imgNativeElement = this.imageElement.nativeElement;
      };
    }
  }

  get image() {
    if (!!this.imageText && this.imageText.length > 0) {
      return this.imageText;
    } else {
      return this.imgNativeElement;
    }
  }
}

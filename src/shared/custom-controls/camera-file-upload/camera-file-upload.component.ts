import { Component, ViewChild, ElementRef, AfterViewInit, Output, EventEmitter, Input } from '@angular/core';
import { filter } from 'rxjs/operators';
import { CameraActions } from './model/camera-actions';
import { CameraManagerService } from './service/camera-manager.service';

@Component({
  selector: 'hpms-camera-file-upload',
  templateUrl: './camera-file-upload.component.html',
  styleUrls: ['./camera-file-upload.component.scss']
})
export class CameraFileUploadComponent implements AfterViewInit {
  @ViewChild('video')
  public video: ElementRef;

  @ViewChild('canvas')
  public canvas: ElementRef;

  public captures: Array<any>;
  @Output() selectedItems = new EventEmitter();
  @Input() set displayVideo(value: boolean) {
    this._showVideo = value;
  }
  private _showVideo = false;
  public constructor(private cameraManagerService: CameraManagerService) {
    this.captures = [];
  }

  public ngAfterViewInit() {
    if (!this._showVideo) {
      return;
    }
    this.subScribeCameraAction();
    setTimeout(() => {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
          this.video.nativeElement.srcObject = stream;
          this.video.nativeElement.play();
        });
      }
    }, 800);
  }

  public capture() {
    let context = this.canvas.nativeElement.getContext('2d').drawImage(this.video.nativeElement, 0, 0, 640, 480);
    this.captures.push(this.canvas.nativeElement.toDataURL('image/png'));
  }
  upload() {
    this.selectedItems.emit(this.captures);
    this.stopVideo();
  }
  deleteCapturedImage(idx) {
    if (idx > -1 && this.captures?.length > 0) {
      this.captures.splice(idx, 1);
    }
  }
  get showVideo() {
    return this._showVideo;
  }
  private subScribeCameraAction() {
    this.cameraManagerService.cameraAction$.pipe(filter(action => action === CameraActions.Play)).subscribe(() => (this._showVideo = true));
    this.cameraManagerService.cameraAction$.pipe(filter(action => action === CameraActions.Stop)).subscribe(() => this.stopVideo());
  }
  private stopVideo() {
    if (this.video && this.video?.nativeElement) {
      setTimeout(() => {
        this.video.nativeElement.srcObject = null;
        this.video.nativeElement.pause();
        this._showVideo = false;
      }, 1000);
    }
  }
}

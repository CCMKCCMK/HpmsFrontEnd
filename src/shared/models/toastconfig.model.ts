import { SnotifyPosition } from 'ng-snotify';
import { ToastNotificationType } from './toast-notification-type';

/**
 * This class contains the all Toast Configuration details
 */
export class ToastConfig {
  private _bodyMaxLength = 100;
  private _titleMaxLength = 15;
  private _backdrop = -1;
  private _position: SnotifyPosition = SnotifyPosition.rightBottom;
  private _timeout = 3000;
  private _showProgressBar = false;
  private _closeOnClick = true;
  private _pauseOnHover = true;
  private _icon = '';
  private _type: ToastNotificationType = ToastNotificationType.Info;

  public get bodyMaxLength(): number {
    return this._bodyMaxLength;
  }
  public set bodyMaxLength(v: number) {
    this._bodyMaxLength = v;
  }

  public get titleMaxLength(): number {
    return this._titleMaxLength;
  }
  public set titleMaxLength(v: number) {
    this._titleMaxLength = v;
  }

  public get backdrop(): number {
    return this._backdrop;
  }
  public set backdrop(v: number) {
    this._backdrop = v;
  }

  public get position(): SnotifyPosition {
    return this._position;
  }
  public set position(v: SnotifyPosition) {
    this._position = v;
  }

  public get timeout(): number {
    return this._timeout;
  }
  public set timeout(v: number) {
    this._timeout = v;
  }

  public get showProgressBar(): boolean {
    return this._showProgressBar;
  }
  public set showProgressBar(v: boolean) {
    this._showProgressBar = v;
  }

  public get closeOnClick(): boolean {
    return this._closeOnClick;
  }
  public set closeOnClick(v: boolean) {
    this._closeOnClick = v;
  }

  public get pauseOnHover(): boolean {
    return this._pauseOnHover;
  }
  public set pauseOnHover(v: boolean) {
    this._pauseOnHover = v;
  }

  public get icon(): string {
    return this._icon;
  }
  public set icon(v: string) {
    this._icon = v;
  }

  public get type(): ToastNotificationType {
    return this._type;
  }
  public set type(v: ToastNotificationType) {
    this._type = v;
  }
}

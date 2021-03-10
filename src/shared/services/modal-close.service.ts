import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ModalCloseService {
  private modalClass = 'sliding-modal';
  closePopout() {
    this.closeModal();
  }
  private closeModal() {
    const allModals = document.getElementsByClassName(this.modalClass);
    if (allModals.length > 0) {
      for (let index = 0; index < allModals.length; index++) {
        if (allModals[index]?.className.toLowerCase().indexOf('open') > -1) {
          const children = allModals[index]?.children;
          for (let childIndex = 0; childIndex < children?.length; childIndex++) {
            const closeButton = children[childIndex]?.getElementsByClassName('close-button');
            if (closeButton.length > 0) {
              const element = closeButton[0] as HTMLButtonElement;
              if (element) {
                element.click();
              }
            }
          }
        }
      }
    }
  }
}

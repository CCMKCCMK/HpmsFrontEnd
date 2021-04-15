import pdfMake from 'pdfmake/build/pdfmake';
import * as _html2canvas from 'html2canvas';
export class HtmltPdfConverter {
  public captureScreen(elementId, fileNameWithExt: string) {
    const data = document.getElementById(elementId);
    const html2canvas: any = _html2canvas;
    html2canvas(data).then(canvas => {
      var data = canvas.toDataURL();
      var docDefinition = {
        content: [
          {
            image: data,
            width: 500
          }
        ]
      };
      pdfMake.createPdf(docDefinition).download(fileNameWithExt);
    });
  }
}

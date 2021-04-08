// import jspdf from 'jspdf';
import * as _html2canvas from 'html2canvas';
export class HtmltPdfConverter {
  public captureScreen(elementId) {
    const data = document.getElementById(elementId);
    const html2canvas: any = _html2canvas;
    html2canvas(data).then(canvas => {
      // Few necessary setting options
      const imgWidth = 208;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const contentDataURL = canvas.toDataURL('image/png');
      // const pdf = new jspdf('p', 'mm', 'a4'); // A4 size page of PDF
      // const position = 0;
      // pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight);
      window.open(contentDataURL);
    });
  }
}

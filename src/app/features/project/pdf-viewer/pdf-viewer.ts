import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgOatPdfViewer } from '@letsprogram/ng-oat';

@Component({
  selector: 'app-pdf-viewer',
  imports: [NgOatPdfViewer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-4 p-4">
      <div>
        <h2 class="text-semibold">PDF Viewer</h2>
        <p class="text-light text-sm">Preview PDF documents stored in your project.</p>
      </div>
      <ng-oat-pdf-viewer
        src="https://snippet.embedpdf.com/ebook.pdf"
        height="calc(100vh - 160px)"
      />
    </div>
  `,
})
export class PdfViewerPage {}

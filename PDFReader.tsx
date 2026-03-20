import * as pdfjsLib from 'pdfjs-dist';

// Set the workerSrc to the CDN or local path for the worker script
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

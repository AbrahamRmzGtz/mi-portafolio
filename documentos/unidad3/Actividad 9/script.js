class FileViewer {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.currentFile = null;
        
        if (typeof pdfjsLib !== 'undefined') {
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        }
    }

    initializeElements() {
        this.dropZone = document.getElementById('dropZone');
        this.fileInput = document.getElementById('fileInput');
        this.fileInfo = document.getElementById('fileInfo');
        this.fileName = document.getElementById('fileName');
        this.fileSize = document.getElementById('fileSize');
        this.fileType = document.getElementById('fileType');
        this.viewerContainer = document.getElementById('viewerContainer');
        this.viewerContent = document.getElementById('viewerContent');
        this.loading = document.getElementById('loading');
        this.closeBtn = document.getElementById('closeBtn');
        this.browseLink = document.querySelector('.browse-link');
    }

    bindEvents() {
       
        this.dropZone.addEventListener('dragover', this.handleDragOver.bind(this));
        this.dropZone.addEventListener('dragleave', this.handleDragLeave.bind(this));
        this.dropZone.addEventListener('drop', this.handleDrop.bind(this));
        
        
        this.dropZone.addEventListener('click', () => this.fileInput.click());
        this.browseLink.addEventListener('click', (e) => {
            e.stopPropagation();
            this.fileInput.click();
        });
        
       
        this.fileInput.addEventListener('change', this.handleFileSelect.bind(this));
        
    
        this.closeBtn.addEventListener('click', this.closeViewer.bind(this));
    }

    handleDragOver(e) {
        e.preventDefault();
        this.dropZone.classList.add('drag-over');
    }

    handleDragLeave(e) {
        e.preventDefault();
        this.dropZone.classList.remove('drag-over');
    }

    handleDrop(e) {
        e.preventDefault();
        this.dropZone.classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    handleFileSelect(e) {
        const files = e.target.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    processFile(file) {
        const allowedTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        ];

        if (!allowedTypes.includes(file.type) && !this.isValidFileExtension(file.name)) {
            this.showError('Tipo de archivo no soportado. Solo se permiten archivos PDF, Word y Excel.');
            return;
        }

       
        if (file.size > 50 * 1024 * 1024) {
            this.showError('El archivo es demasiado grande. Tamaño máximo: 50MB');
            return;
        }

        this.currentFile = file;
        this.showFileInfo(file);
        this.viewFile(file);
    }

    isValidFileExtension(fileName) {
        const validExtensions = ['.pdf', '.doc', '.docx', '.xls', '.xlsx'];
        const extension = fileName.toLowerCase().substr(fileName.lastIndexOf('.'));
        return validExtensions.includes(extension);
    }

    showFileInfo(file) {
        this.fileName.textContent = file.name;
        this.fileSize.textContent = this.formatFileSize(file.size);
        this.fileType.textContent = this.getFileTypeDescription(file);
        this.fileInfo.style.display = 'block';
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    getFileTypeDescription(file) {
        const extension = file.name.toLowerCase().substr(file.name.lastIndexOf('.'));
        const types = {
            '.pdf': 'Documento PDF',
            '.doc': 'Documento Word (DOC)',
            '.docx': 'Documento Word (DOCX)',
            '.xls': 'Hoja de cálculo Excel (XLS)',
            '.xlsx': 'Hoja de cálculo Excel (XLSX)'
        };
        return types[extension] || 'Documento';
    }

    async viewFile(file) {
        this.showLoading(true);
        
        try {
            const extension = file.name.toLowerCase().substr(file.name.lastIndexOf('.'));
            
            switch (extension) {
                case '.pdf':
                    await this.viewPDF(file);
                    break;
                case '.doc':
                case '.docx':
                    await this.viewWord(file);
                    break;
                case '.xls':
                case '.xlsx':
                    await this.viewExcel(file);
                    break;
                default:
                    throw new Error('Tipo de archivo no soportado');
            }
            
            this.showViewer(true);
        } catch (error) {
            console.error('Error al visualizar el archivo:', error);
            this.showError('Error al cargar el archivo: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }

    async viewPDF(file) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        
        this.viewerContent.innerHTML = '<div class="pdf-viewer" id="pdfViewer"></div>';
        const pdfViewer = document.getElementById('pdfViewer');
        
        
        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const scale = 1.5;
            const viewport = page.getViewport({ scale });
            
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;
            canvas.className = 'pdf-page';
            
            const renderContext = {
                canvasContext: context,
                viewport: viewport
            };
            
            await page.render(renderContext).promise;
            pdfViewer.appendChild(canvas);
        }
    }

    async viewWord(file) {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer });
        
        this.viewerContent.innerHTML = `
            <div class="word-content">
                ${result.value}
            </div>
        `;
        
        if (result.messages.length > 0) {
            console.warn('Advertencias al convertir Word:', result.messages);
        }
    }

    async viewExcel(file) {
        const arrayBuffer = await file.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        
        let htmlContent = '<div class="excel-container">';
        
        workbook.SheetNames.forEach((sheetName, index) => {
            const worksheet = workbook.Sheets[sheetName];
            const htmlTable = XLSX.utils.sheet_to_html(worksheet, {
                table: {
                    className: 'excel-table'
                }
            });
            
            if (workbook.SheetNames.length > 1) {
                htmlContent += `<h3 style="margin: 20px 0 10px 0; color: #2c3e50;">Hoja: ${sheetName}</h3>`;
            }
            
            htmlContent += htmlTable;
            
            if (index < workbook.SheetNames.length - 1) {
                htmlContent += '<hr style="margin: 30px 0; border: 1px solid #eee;">';
            }
        });
        
        htmlContent += '</div>';
        this.viewerContent.innerHTML = htmlContent;
    }

    showLoading(show) {
        this.loading.style.display = show ? 'flex' : 'none';
    }

    showViewer(show) {
        this.viewerContainer.style.display = show ? 'block' : 'none';
    }

    showError(message) {
        this.viewerContent.innerHTML = `<div class="error">${message}</div>`;
        this.showViewer(true);
    }

    closeViewer() {
        this.showViewer(false);
        this.fileInfo.style.display = 'none';
        this.viewerContent.innerHTML = '';
        this.currentFile = null;
        this.fileInput.value = '';
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new FileViewer();
});
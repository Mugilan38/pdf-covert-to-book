let pdfDoc = null;
let pageNum = 1;
let scale = 1.3; // Adjust scale for realistic book page size

const leftCanvas = document.getElementById("left-page");
const rightCanvas = document.getElementById("right-page");
const leftCtx = leftCanvas.getContext("2d");
const rightCtx = rightCanvas.getContext("2d");

document.getElementById("pdf-upload").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
        const fileReader = new FileReader();
        fileReader.onload = function() {
            const typedarray = new Uint8Array(this.result);
            loadPDF(typedarray);
        };
        fileReader.readAsArrayBuffer(file);
    } else {
        alert("Please upload a valid PDF file.");
    }
});

function loadPDF(data) {
    pdfjsLib.getDocument(data).promise.then(pdfDoc_ => {
        pdfDoc = pdfDoc_;
        document.getElementById("page-count").textContent = pdfDoc.numPages;
        document.getElementById("book-container").style.display = "block";
        renderBook();
    });
}

function renderPage(num, canvas, ctx) {
    pdfDoc.getPage(num).then(page => {
        const viewport = page.getViewport({ scale });
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        const renderCtx = {
            canvasContext: ctx,
            viewport
        };
        page.render(renderCtx);
    });
}

function renderBook() {
    if (pageNum > 1) renderPage(pageNum - 1, leftCanvas, leftCtx);
    if (pageNum <= pdfDoc.numPages) renderPage(pageNum, rightCanvas, rightCtx);

    document.getElementById("page-num").innerText = pageNum;
}

document.getElementById("next").addEventListener("click", () => {
    if (pageNum + 1 < pdfDoc.numPages) {
        pageNum += 2;
        renderBook();
    }
});

document.getElementById("prev").addEventListener("click", () => {
    if (pageNum > 2) {
        pageNum -= 2;
        renderBook();
    }
});

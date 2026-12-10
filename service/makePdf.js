const pdfmake = require("pdfmake")

const fonts = {
    Roboto: {
        normal: 'jsnode/fonts/DejaVuSans.ttf',
        bold: 'jsnode/fonts/DejaVuSans-Bold.ttf',
        italics: 'jsnode/fonts/DejaVuSans.ttf',
        
        bolditalics: 'jsnode/fonts/DejaVuSans.ttf'
    }
}

const pdfMake = () => {
    try {
        const docDefinition = {
            content: [
                {
                    text: "Palak Pandey",
                }

            ]
        }
        pdfmake.createPdf(pdfMake).write('document.pdf').catch(console.error);
    } catch (error) {

    }
}

module.exports = pdfMake

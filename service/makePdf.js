// const pdfmake = require("pdfmake")


const createPdff = async () => {
    // try {

    //     pdfmake.addFonts({
    //         OpenSans: {
    //             normal: './public/fonts/open-sans/OpenSans-Regular.ttf',
    //             bold: './public/fonts/open-sans/OpenSans-Bold.ttf',
    //             italics: './public/fonts/open-sans/OpenSans-Italic.ttf',

    //             bolditalics: './public/fonts/open-sans/OpenSans-BoldItalic.ttf'
    //         }
    //     });

        
    //     const docDefinition = {
    //         pageSize: 'A4',
    //         pageMargins: [40, 50, 40, 50],
    //         background: function (currentPage, pageSize) {
    //             return [
    //                 // Top-right geometric shapes
    //                 {
    //                     canvas: [
    //                         // Small pink triangle top right
    //                         {
    //                             type: 'polygon',
    //                             points: [
    //                                 { x: pageSize.width - 90, y: 0 },
    //                                 { x: pageSize.width, y: 0 },
    //                                 { x: pageSize.width, y: 40 }
    //                             ],
    //                             color: '#ECA0B2'
    //                         },
    //                         // Large teal triangle top right
    //                         {
    //                             type: 'polygon',
    //                             points: [
    //                                 { x: pageSize.width - 110, y: 0 },
    //                                 { x: pageSize.width, y: 110 },
    //                                 { x: pageSize.width, y: 0 }
    //                             ],
    //                             color: '#008BA3'
    //                         },
    //                         // Bottom-left geometric shapes
    //                         // Small teal triangle at the bottom left edge
    //                         {
    //                             type: 'polygon',
    //                             points: [
    //                                 { x: 0, y: pageSize.height - 90 },
    //                                 { x: 45, y: pageSize.height },
    //                                 { x: 0, y: pageSize.height }
    //                             ],
    //                             color: '#008BA3'
    //                         },
    //                         // Pink triangle at bottom left corner
    //                         {
    //                             type: 'polygon',
    //                             points: [
    //                                 { x: 30, y: pageSize.height },
    //                                 { x: 130, y: pageSize.height - 100 },
    //                                 { x: 210, y: pageSize.height }
    //                             ],
    //                             color: '#ECA0B2'
    //                         }
    //                     ]
    //                 }
    //             ];
    //         },
    //         content: [
    //             // Header Title
    //             {
    //                 text: 'INVOICE',
    //                 style: 'headerTitle',
    //                 margin: [0, 20, 0, 35]
    //             },

    //             // Metadata details (Date Issued, Invoice No vs Issued to)
    //             {
    //                 columns: [
    //                     {
    //                         width: '45%',
    //                         stack: [
    //                             { text: 'Date Issued:', style: 'metaLabel' },
    //                             { text: '02 January 2030', style: 'metaValue', margin: [0, 2, 0, 10] },
    //                             { text: 'Invoice No:', style: 'metaLabel' },
    //                             { text: '01234', style: 'metaValue' }
    //                         ]
    //                     },
    //                     {
    //                         width: '55%',
    //                         stack: [
    //                             { text: 'Issued to:', style: 'metaLabel' },
    //                             { text: 'Sacha Dubois', style: 'metaValue', margin: [0, 2, 0, 1] },
    //                             { text: '123 Anywhere St., Any City,', style: 'metaValue', margin: [0, 0, 0, 1] },
    //                             { text: 'ST 12345', style: 'metaValue' }
    //                         ]
    //                     }
    //                 ],
    //                 margin: [0, 0, 0, 35]
    //             },

    //             // Main Invoice Table
    //             {
    //                 style: 'tableExample',
    //                 table: {
    //                     widths: [35, '*', 45, 80, 85],
    //                     // The table has 4 rows: 1 header, 2 item rows, 1 grand total row
    //                     body: [
    //                         [
    //                             { text: 'NO', style: 'tableHeader', alignment: 'center' },
    //                             { text: 'DESCRIPTION', style: 'tableHeader', alignment: 'left' },
    //                             { text: 'QTY', style: 'tableHeader', alignment: 'center' },
    //                             { text: 'PRICE', style: 'tableHeader', alignment: 'center' },
    //                             { text: 'SUBTOTAL', style: 'tableHeader', alignment: 'center' }
    //                         ],
    //                         [
    //                             { text: '1', style: 'tableCell', alignment: 'center', margin: [0, 10, 0, 10] },
    //                             { text: 'Item 1', style: 'tableCell', alignment: 'left', margin: [5, 10, 0, 10] },
    //                             { text: '1', style: 'tableCell', alignment: 'center', margin: [0, 10, 0, 10] },
    //                             { text: '$ 100', style: 'tableCell', alignment: 'center', margin: [0, 10, 0, 10] },
    //                             { text: '$ 200', style: 'tableCell', alignment: 'center', margin: [0, 10, 0, 10] }
    //                         ],
    //                         [
    //                             { text: '2', style: 'tableCell', alignment: 'center', margin: [0, 5, 0, 140] }, // Large margin to create whitespace
    //                             { text: 'Item 2', style: 'tableCell', alignment: 'left', margin: [5, 5, 0, 140] },
    //                             { text: '2', style: 'tableCell', alignment: 'center', margin: [0, 5, 0, 140] },
    //                             { text: '$ 50', style: 'tableCell', alignment: 'center', margin: [0, 5, 0, 140] },
    //                             { text: '$ 100', style: 'tableCell', alignment: 'center', margin: [0, 5, 0, 140] }
    //                         ],
    //                         [
    //                             {
    //                                 text: 'GRAND TOTAL',
    //                                 style: 'totalLabel',
    //                                 colSpan: 4,
    //                                 alignment: 'right',
    //                                 margin: [0, 12, 15, 12]
    //                             },
    //                             {},
    //                             {},
    //                             {},
    //                             {
    //                                 text: '$ 300',
    //                                 style: 'totalValue',
    //                                 alignment: 'center',
    //                                 margin: [0, 12, 0, 12]
    //                             }
    //                         ]
    //                     ]
    //                 },
    //                 layout: {
    //                     hLineWidth: function (i, node) {
    //                         return (i === 0 || i === 1 || i === node.table.body.length - 1 || i === node.table.body.length) ? 1 : 0;
    //                     },
    //                     vLineWidth: function (i, node) {
    //                         return 1;
    //                     },
    //                     hLineColor: function (i, node) {
    //                         return '#7A7A7A';
    //                     },
    //                     vLineColor: function (i, node) {
    //                         return '#7A7A7A';
    //                     },
    //                     fillColor: function (rowIndex, node, columnIndex) {
    //                         return (rowIndex === 0) ? '#E5E5E5' : null;
    //                     }
    //                 }
    //             },

    //             // Footer section: Notes on left, Signature on right
    //             {
    //                 columns: [
    //                     {
    //                         width: '55%',
    //                         stack: [
    //                             { text: 'Note:', style: 'noteTitle', margin: [0, 30, 0, 4] },
    //                             { text: 'Bank Name: Rimberio', style: 'noteText' },
    //                             { text: 'Account No: 0123 4567 8901', style: 'noteText' }
    //                         ]
    //                     },
    //                     {
    //                         width: '45%',
    //                         stack: [
    //                             {
    //                                 text: 'Claudia',
    //                                 style: 'signatureFont',
    //                                 alignment: 'center',
    //                                 margin: [0, 15, 0, 2]
    //                             },
    //                             {
    //                                 canvas: [
    //                                     {
    //                                         type: 'line',
    //                                         x1: 40, y1: 0,
    //                                         x2: 200, y2: 0,
    //                                         lineWidth: 0.8,
    //                                         lineColor: '#7A7A7A'
    //                                     }
    //                                 ],
    //                                 margin: [0, 0, 0, 5]
    //                             },
    //                             {
    //                                 text: 'Finance Manager',
    //                                 style: 'signatureTitle',
    //                                 alignment: 'center'
    //                             }
    //                         ]
    //                     }
    //                 ],
    //                 margin: [0, 10, 0, 0]
    //             }
    //         ],

    //         styles: {
    //             headerTitle: {
    //                 fontSize: 32,
    //                 bold: true,
    //                 font: 'OpenSans',
    //                 color: '#333333',
    //                 characterSpacing: 2
    //             },
    //             metaLabel: {
    //                 fontSize: 12,
    //                 bold: true,
    //                 color: '#555555',
    //                 characterSpacing: 0.5
    //             },
    //             metaValue: {
    //                 fontSize: 11,
    //                 color: '#666666',
    //                 characterSpacing: 0.2
    //             },
    //             tableHeader: {
    //                 fontSize: 9.5,
    //                 bold: true,
    //                 color: '#333333',
    //                 characterSpacing: 1,
    //                 margin: [0, 8, 0, 8]
    //             },
    //             tableCell: {
    //                 fontSize: 11,
    //                 color: '#555555'
    //             },
    //             totalLabel: {
    //                 fontSize: 10,
    //                 bold: true,
    //                 color: '#333333',
    //                 characterSpacing: 1
    //             },
    //             totalValue: {
    //                 fontSize: 12,
    //                 bold: true,
    //                 color: '#222222'
    //             },
    //             noteTitle: {
    //                 fontSize: 12,
    //                 bold: true,
    //                 color: '#444444',
    //                 characterSpacing: 0.5
    //             },
    //             noteText: {
    //                 fontSize: 10,
    //                 color: '#666666',
    //                 lineHeight: 1.3
    //             },
    //             signatureFont: {
    //                 fontSize: 32,
    //                 font: 'OpenSans', // Use 'Times' (italic) or configure a script font like 'GreatVibes' if registered
    //                 italics: true,
    //                 color: '#555555'
    //             },
    //             signatureTitle: {
    //                 fontSize: 10,
    //                 color: '#555555'
    //             }
    //         },
    //         defaultStyle: {
    //             font: 'OpenSans'
    //         }
    //     };

    //     // const docDefinition = {
    //     //     content: [
    //     //         {
    //     //             alignment: 'center',
    //     //             table: {
    //     //                 widths: ['*', '*', '*', '*', '*', '*', '*',],
    //     //                 body: [

    //     //                     [
    //     //                         {
    //     //                             text: "Sr.No ",
    //     //                             style: "tableHeader",
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: 'Name',
    //     //                             style: "tableHeader",
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: 'Price',
    //     //                             style: "tableHeader",
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: "Qty",
    //     //                             style: "tableHeader",
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: 'Subtotal',
    //     //                             style: "tableHeader",
    //     //                             border: [true, true, true, true],
    //     //                         },

    //     //                     ],
    //     //                     [
    //     //                         {
    //     //                             text: "1",
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: 'Teddy',
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: '200',
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: "2",
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: '400',
    //     //                             border: [true, true, true, true],
    //     //                         },

    //     //                     ],
    //     //                     [
    //     //                         {
    //     //                             text: "2",
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: 'Penguin',
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: '200',
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: "2",
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: '400',
    //     //                             border: [true, true, true, true],
    //     //                         },

    //     //                     ],

    //     //                     [
    //     //                         {
    //     //                             text: "",
    //     //                             border: [true, true, false, true],
    //     //                         },
    //     //                         {
    //     //                             colSpan: 3,
    //     //                             text: 'Total',
    //     //                             alignment: "right",
    //     //                             border: [false, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             colspan: 1,
    //     //                             text: '',
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {
    //     //                             text: "",
    //     //                             border: [true, true, true, true],
    //     //                         },
    //     //                         {

    //     //                             text: '800',
    //     //                             border: [true, true, true, true],
    //     //                         },

    //     //                     ],



    //     //                 ],
    //     //             },
    //     //         },

    //     //         {
    //     //             alignment: 'center',
    //     //             table: {
    //     //                 widths: ['*', '*', '*', '*', '*'],
    //     //                 body: [
    //     //                     // [
    //     //                     //     {
    //     //                     //         text: "",

    //     //                     //         border: [false, false, false, false],
    //     //                     //     },
    //     //                     //     {
    //     //                     //         text: '',

    //     //                     //         border: [false, false, false, false],
    //     //                     //     },
    //     //                     //     {
    //     //                     //         text: '',

    //     //                     //         border: [false, false, false, false],
    //     //                     //     },
    //     //                     //     {
    //     //                     //         text: "",

    //     //                     //         border: [false, false, false, false],
    //     //                     //     },
    //     //                     //     {
    //     //                     //         text: '',

    //     //                     //         border: [false, false, false, false],
    //     //                     //     },

    //     //                     // ],
    //     //                     [
    //     //                         {
    //     //                             text: "Signature",
    //     //                             // colSpan: 1,
    //     //                             margin: [0, 10, 0, 5],
    //     //                             border: [false, false, false, false],
    //     //                         },


    //     //                         {
    //     //                             text: '',
    //     //                             border: [false, false, false, false],
    //     //                         },
    //     //                         {
    //     //                             text: '',
    //     //                             border: [false, false, false, false],
    //     //                         },
    //     //                         // {
    //     //                         //     text: "",
    //     //                         //     border: [false, false, false, false],
    //     //                         // },

    //     //                         {

    //     //                             image: 'public/imagessss/cou2.jpg',
    //     //                             width: 80,
    //     //                             margin: [0, 5, 0, 5],
    //     //                             border: [false, false, false, true],
    //     //                         },


    //     //                     ],

    //     //                      [
    //     //                         {
    //     //                             text: "",
    //     //                             // colSpan: 1,
    //     //                             margin: [0, 10, 0, 5],
    //     //                             border: [false, false, false, false],
    //     //                         },


    //     //                         {
    //     //                             text: '',
    //     //                             border: [false, false, false, false],
    //     //                         },
    //     //                         {
    //     //                             text: '',
    //     //                             border: [false, false, false, false],
    //     //                         },
    //     //                         // {
    //     //                         //     text: "",
    //     //                         //     border: [false, false, false, false],
    //     //                         // },

    //     //                         {

    //     //                           text: "Signature",
    //     //                           fontSize:8,
    //     //                             border: [false, false, false, false],
    //     //                         },


    //     //                     ],




    //     //                 ],
    //     //             },
    //     //         },


    //     //     ],
    //     //     // content: [
    //     //     //     {
    //     //     //         style: 'tableExample', table: {
    //     //     //             // heights: [20, 90, 200],
    //     //     //             widths: ['*', '*', '*', '*', '*'],
    //     //     //             body: [


    //     //     //                 [{ text: 'Sr. No', style: 'tableHeader', }, { text: 'Item Name', style: 'tableHeader' }, { text: 'QTY', style: 'tableHeader' }, { text: 'Price', style: 'tableHeader' }, { text: 'SubTotal', style: 'tableHeader' }],
    //     //     //                 [
    //     //     //                     "1",
    //     //     //                     "Penguin",
    //     //     //                     "2",
    //     //     //                     "400",
    //     //     //                     "800"
    //     //     //                 ],
    //     //     //                 [
    //     //     //                     "2",
    //     //     //                     "Teddy",
    //     //     //                     "900",
    //     //     //                     "3",
    //     //     //                     "2700"
    //     //     //                 ],
    //     //     //                 [
    //     //     //                     {
    //     //     //                         text: 'total',
    //     //     //                         colSpan: 4, alignment: 'right',
    //     //     //                         border: [true, true, true, true],
    //     //     //                     }, { text: '3500' }],
    //     //     //             ]
    //     //     //         }
    //     //     //     },
    //     //     // ],
    //     //     defaultStyle: {
    //     //         font: 'OpenSans' // Prevents pdfmake from defaulting to Roboto
    //     //     },
    //     //     styles: {
    //     //         tableExample: {
    //     //             margin: [0, 5, 0, 15],
    //     //         },
    //     //         tableHeader: {
    //     //             fillColor: '#E0E0E0'
    //     //         }
    //     //     }
    //     // }
    //     await pdfmake.createPdf(docDefinition)
    //         .write('document.pdf')
    //         .catch(console.error);
    // } catch (error) {
    //     console.log("error in generate pdf", error);

    // }
}

module.exports = createPdff



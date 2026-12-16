const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        version: '1.0.0',            // by default: '1.0.0'
        title: 'LMS APIs',              // by default: 'REST API'
        description: ''         // by default: ''
    },
    host: 'node-backend-wheat.vercel.app',                 // by default: 'localhost:3000'
    basePath: '/api/v1',             // by default: '/'
    schemes: [],              // by default: ['http']
    consumes: [],             // by default: ['application/json']
    produces: [],             // by default: ['application/json']
    tags: [                   // by default: empty Array
        {
            name: 'Category',             // Tag name
            description: ''       // Tag description
        },
        {
            name: 'Course',             // Tag name
            description: ''       // Tag description
        },
        {
            name: 'Section',             // Tag name
            description: ''       // Tag description
        },
        {
            name: 'Content',             // Tag name
            description: ''       // Tag description
        },
        {
            name: 'User',             // Tag name
            description: ''       // Tag description
        },
        {
            name: 'Cart',             // Tag name
            description: ''       // Tag description
        },
        {
            name: 'Reviews',             // Tag name
            description: ''       // Tag description
        },
        // { ... }
    ],
    securityDefinitions: {},  // by default: empty object
    definitions: {}           // by default: empty object
};

const outputFile = './swagger-output.json';
const routes = ['./routes/api/v1/index.js'];

/* NOTE: If you are using the express Router, you must pass in the 'routes' only the 
root file where the route starts, such as index.js, app.js, routes.js, etc ... */

swaggerAutogen(outputFile, routes, doc);
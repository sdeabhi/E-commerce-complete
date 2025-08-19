"use strict";

const { MessagesEnglish } = require('../../constants/index'); 

var exportFuns = {};

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

exportFuns.send = (req, res, status, message_code, data = {}) => {

    const message = (() => {
        if (data && data.errors && data.errors.length > 0) {
            // Map and translate errors using MessagesEnglish
            data.errors = data.errors.map(item => {
                item.errText = MessagesEnglish[item.errText] || item.errText;
                return item;
            });

            // Combine all error messages into a single string
            return data.errors.map(item => item.errText).join(" | ");
        }
        // Default message translation
        return MessagesEnglish[message_code] || message_code;
    })();

    // Construct the response object
    const resObj = {
        "status": status,
        "message": message,
        "data": data
    };

    res.status(status).json(resObj);
    return true;
};

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = exportFuns;

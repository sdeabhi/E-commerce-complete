"use strict";

const fs = require('fs');
const request = require('request');
const sharp = require('sharp');

var exportFuns = {};

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

exportFuns.downloadMediaByUrl = (mediaUrl, fileDestPath) => {
    return new Promise((resolve, reject) => {
        request(mediaUrl)
            .pipe(fs.createWriteStream(fileDestPath))
            .on('close', function () {
                resolve();
            })
            .on('error', function (err) {
                reject(err);
            });
    });
};

exportFuns.getMediaTypeByExtension = (extension) => {
    extension = extension.toLowerCase();
    const image_type_extensions = ['jpeg', 'jpg', 'png', 'gif'];
    const video_type_extensions = ['mp4', '3gp', 'wmv', 'webm', 'flv'];
    const doc_type_extensions = ['doc', 'docx', 'odt', 'pdf'];
    const audio_type_extensions = ['mp3', 'wma'];

    if (image_type_extensions.includes(extension)) {
        return 'image';
    } else if (video_type_extensions.includes(extension)) {
        return 'video';
    } else if (doc_type_extensions.includes(extension)) {
        return 'document';
    } else if (audio_type_extensions.includes(extension)) {
        return 'audio';
    } else {
        return '';
    }
};

exportFuns.getMediaTypeByMimeType = (mimeType) => {
    const image_type_mimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    const video_type_mimeTypes = ['video/mp4', 'video/3gp', 'video/wmv', 'video/webm', 'video/flv'];
    const doc_type_mimeTypes = ['application/doc', 'application/docx', 'application/odt', 'application/pdf', 'application/xlsx'];
    const audio_type_mimeTypes = ['audio/mp3', 'audio/wma'];

    if (image_type_mimeTypes.includes(mimeType)) {
        return 'image';
    } else if (video_type_mimeTypes.includes(mimeType)) {
        return 'video';
    } else if (doc_type_mimeTypes.includes(mimeType)) {
        return 'document';
    } else if (audio_type_mimeTypes.includes(mimeType)) {
        return 'audio';
    } else {
        return '';
    }
};

exportFuns.isFileTypeImage = (mimeType) => {
    const image_type_mimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    return image_type_mimeTypes.includes(mimeType);
};

exportFuns.isFileTypeVideo = (mimeType) => {
    const video_type_mimeTypes = ['video/mp4'];
    return video_type_mimeTypes.includes(mimeType);
};

exportFuns.isFileTypePdf = (mimeType) => {
    const doc_type_mimeTypes = ['application/pdf'];
    return doc_type_mimeTypes.includes(mimeType);
};

exportFuns.createDirectory = (path) => {
    return new Promise((resolve, reject) => {
        if (!fs.existsSync(path)) {
            fs.mkdir(path, { recursive: true }, (err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        } else {
            resolve();
        }
    });
};

exportFuns.deleteFile = (path) => {
    return new Promise((resolve, reject) => {
        if (fs.existsSync(path)) {
            fs.unlink(path, (err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        } else {
            resolve();
        }
    });
};

exportFuns.deleteFolderRecursive = (path) => {
    return new Promise((resolve, reject) => {
        if (fs.existsSync(path)) {
            fs.readdir(path, (err, files) => {
                if (err) {
                    reject(err);
                } else {
                    let deletePromises = files.map(file => {
                        const curPath = `${path}/${file}`;
                        return new Promise((resolve, reject) => {
                            fs.lstat(curPath, (err, stats) => {
                                if (err) {
                                    reject(err);
                                } else if (stats.isDirectory()) {
                                    exportFuns.deleteFolderRecursive(curPath).then(resolve).catch(reject);
                                } else {
                                    fs.unlink(curPath, (err) => {
                                        if (err) {
                                            reject(err);
                                        } else {
                                            resolve();
                                        }
                                    });
                                }
                            });
                        });
                    });

                    Promise.all(deletePromises).then(() => {
                        fs.rmdir(path, (err) => {
                            if (err) {
                                reject(err);
                            } else {
                                resolve();
                            }
                        });
                    }).catch(reject);
                }
            });
        } else {
            resolve();
        }
    });
};

exportFuns.uploadFile = (fileData, destPath) => {
    return new Promise((resolve, reject) => {
        const fileName = Date.now() + fileData.name.replace(/[^0-9a-z.]/gi, '');
        const destFilePath = `${destPath}/${fileName}`;
        const file_data_bitmap = Buffer.from(fileData.data, 'base64');

        fs.writeFile(destFilePath, file_data_bitmap, (err) => {
            if (err) {
                reject(err);
            } else {
                resolve(fileName);
            }
        });
    });
};

exportFuns.createThumbnail = (filePath, thumbPath, width = 200, height = 200) => {
    return sharp(filePath)
        .rotate()
        .resize(width, height)
        .toFile(thumbPath);
};

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

exportFuns.generateXlsxFileByJson = async (headerOpts = [], rowsData = [], filePath = "") => {
    const writeStream = fs.createWriteStream(filePath, {
        flags: "w",
        encoding: "utf8",
        mode: 0o666,
        autoClose: true,
        emitClose: true,
        start: 0
    });

    let header = headerOpts.join("\t") + "\n";
    writeStream.write(header);

    for (let item of rowsData) {
        let row = item.join("\t") + "\n";
        writeStream.write(row);
    }

    writeStream.close();
};

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = exportFuns;

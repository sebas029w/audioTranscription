const fs = require(`fs`);  ///importacion de modulos///
const path =require(`path`);
const speech = require('@google-cloud/speech');  

const client = new speech.SpeechClient();

async function trasncribeAudio(audioFilePath, languageCode = `es-ES`) {
    try {
        if (!fs.existsSync(audioFilePath)){///Error de archivo//
            throw new Error (`No se encontro archivo para transcribir`);
        }
        console.log(`Procesando archivo`);
        const audioFile = fs.readFileSync(audioFilePath);
        const base64 = toString(audioFile).toLowerCase();///convertir audio//

        const extension = path.extname(audioFilePath); ///identificar extension///
        let encoding;
        switch (extension) {
            case `.mp3`:
                encoding =`MP3`;
                break;
            case `.mp4`:
                encoding= `MP4`;
                break;
            case `.wav`:
                encoding= `LINEAR16`;
                break
            case `.flac`:
                encoding= `FLAC`;
                break
            default: 
            encoding = `MP3`;
                break;
        }

    }catch{

    }
}
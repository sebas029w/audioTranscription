const fs = require(`fs`);  ///importacion de modulos///
const path =require(`path`);
const speech = require('@google-cloud/speech');  

const client = new speech.SpeechClient();

async function transcribeAudio(audioFilePath, languageCode=`es-ES` ) {
    if (!fs.existsSync(audioFilePath)){    /////error de archivo///
        throw new Error(`No existe archivo para importar`);
    }   
     console.log(`procesando el archivo ${audioFilePath}`);

     const audioFile = fs.readFileSync(audioFilePath); ////convertir audio a base64////
     const base64 = audioFile.toString("base64");

     const extension = path.extname(audioFilePath).toLowerCase();
     let encoding;

     switch (extension) {  ///Reconocer extension////
        case  `.mp3`:
            encoding = `MP3`;
            break;
        case `.mp4`:
            encoding = `MP4`;
            break
        case `.wav`:
            encoding = `LINEAR16`;
            break
        case `.flac`:
            encoding = `FLAC`;
            break;
        default:
            encoding = `MP3`;
            break;
     }
}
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
     const base64 = audioFile.toString("base64")

     
}
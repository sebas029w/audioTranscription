const fs = require(`fs`);  ///importacion de modulos///
const path =require(`path`);
const speech = require('@google-cloud/speech');  

const client = new speech.SpeechClient();

async function transcribeAudio(audioFilePath, languageCode=`es-ES` ) {
    if (!fs.existsSync(audioFilePath)){
        throw new Error(`No existe archivo para importar`)
    }   
    
}
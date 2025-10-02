const fs = require(`fs`);  ///importacion de modulos///
const path =require(`path`);
const speech = require('@google-cloud/speech');  
const { config } = require('process');
const { error } = require('console');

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
        const request ={
            audio: {
                content: base64,
            },
        config: {
            encoding: encoding,
            sampleRateHerzt:1600,
            languageCode:languageCode,
            mondel: "latest_long",
            enableAutomaticPunctuaction:true,
            enableWordTimeOffsets:false,
            maxAlternatives: 1,
        },
        };
        console.log(`Transcribiendo en el servidor`)
        const [response] = await client.recognize(request);///espera la resspuesta y almacena//7

        if (!response.results || response.results.lenght == 0){
            throw new Error (`El servidor no pudo procesar la solicitud`)
        }//// error de que la respueste este vacia o no este////

        const transcription = response.results ////traer el transcrip 0 en las alternatives(transcripcion)//
        .map(result => result.alternatives[0].transcript)
        .join(`\n`);

        const outputAudioFile = path.join(///guarda la ruta de el nuevo archivo///
            path.dirname(audioFilePath),
            `${path.basename(audioFilePath, path.extname(audioFilePath))}_transcription.txt`
        );
        ////crear el archivo transcription.txt//
        fs.writeFileSync(outputAudioFile,transcription);

        console.log(`transcripcion guardada exitosamente en ${outputAudioFile}`);
        return transcription;
    }catch(error) {
        console.error(`error durante la transcripción`,error.message);
        throw error;

    }
}

////declarar el audio///
const audioPath = `src/audio.mp3`;

trasncribeAudio (audioPath, `es-ES`)
.then(transcription => {
    console.log(`transcripción exitosa`);
} )
.catch (error =>{
    console.error(`fallo la trascripción`);
});

module.exports = {trasncribeAudio};
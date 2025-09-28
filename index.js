const fs = require(`fs`);
const path = require(`path`);
const speech = require(`@google-cloud/speech`);
const client = new speech.SpeechClient();


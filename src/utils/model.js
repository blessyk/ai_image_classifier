import * as mobilenet from '@tensorflow-models/mobilenet'
import '@tensorflow/tfjs'

let model

export async function loadModel() {
    model = await mobilenet.load()
    console.log("Model loaded")
}

export async function predictImage(imgElement){
    if(!model) return []

    const predictions = await model.classify(imgElement)
    return predictions
}
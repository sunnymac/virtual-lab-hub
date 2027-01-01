// Classic worker so MediaPipe can load its WASM glue through importScripts.
const base = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21'
const model =
  'https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/int8/1/efficientdet_lite0.tflite'
let detector
self.onmessage = async ({ data }) => {
  try {
    if (!detector) {
      const { FilesetResolver, ObjectDetector } = await import(base + '/vision_bundle.mjs')
      postMessage({ status: 'Loading vision runtime and EfficientDet Lite0…' })
      const files = await FilesetResolver.forVisionTasks(base + '/wasm')
      detector = await ObjectDetector.createFromOptions(files, {
        baseOptions: { modelAssetPath: model },
        runningMode: 'IMAGE',
        maxResults: 12,
        scoreThreshold: 0.05,
      })
    }
    postMessage({ status: 'Detecting objects on this device…' })
    const bitmap = await createImageBitmap(data)
    const results = detector
      .detect(bitmap)
      .detections.map(({ categories, boundingBox }) => [
        categories[0].categoryName,
        categories[0].score,
        boundingBox.originX,
        boundingBox.originY,
        boundingBox.width,
        boundingBox.height,
      ])
    bitmap.close()
    postMessage({ results })
  } catch (e) {
    postMessage({ error: String(e) })
  }
}

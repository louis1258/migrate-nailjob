function buildFirebaseImageURL(encodedPath) {
    return `https://firebasestorage.googleapis.com/v0/b/nailsupplyus-demo.appspot.com/o/${encodedPath}?alt=media&token=${`f3aa655d-0f99-417a-b7ea-42d7f26c20ef`}`;
  }
module.exports = { buildFirebaseImageURL };
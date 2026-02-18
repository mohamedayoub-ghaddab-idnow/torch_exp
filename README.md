# LiveSwitch Torch Control POC

A React + Vite proof-of-concept application demonstrating how to control a device's torch/flashlight using the LiveSwitch library.

## Features

- Toggle device torch/flashlight on and off
- Uses LiveSwitch LocalMedia API
- Accesses underlying MediaStreamTrack for torch control
- Comprehensive error handling and user feedback
- HTTPS support for secure camera access

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A mobile device with a rear camera and flashlight (for testing)
- HTTPS connection (required for camera access)

## Installation

```bash
npm install
```

## Development

Run the development server with HTTPS:

```bash
npm run dev
```

The app will be available at `https://localhost:5173` (or another port if 5173 is in use).

**Note:** You may need to accept the self-signed certificate warning in your browser.

## LiveSwitch SDK Integration

This POC includes a mock LiveSwitch implementation for development purposes. To use the actual LiveSwitch SDK:

1. Obtain the LiveSwitch SDK from [LiveSwitch](https://www.liveswitch.io/)
2. Replace the mock implementation in `index.html` with the actual SDK script tag:

```html
<script src="https://cdn.liveswitch.io/fm.liveswitch.js"></script>
```

Or use a local copy:

```html
<script src="/path/to/fm.liveswitch.js"></script>
```

## How It Works

1. **Initialize Camera**: The component uses `fm.liveswitch.LocalMedia` with `facingMode: 'environment'` to access the rear camera
2. **Access Native Track**: Retrieves the underlying `MediaStreamTrack` from LiveSwitch's abstraction layer
3. **Apply Torch Constraints**: Uses the standard WebRTC API `applyConstraints({ advanced: [{ torch: true }] })` to control the torch

## Browser Compatibility

- **Best Support**: Chrome for Android
- **Requirements**:
  - HTTPS connection
  - Rear camera with flashlight
  - Camera permissions granted

## Technical Details

The torch functionality works through these steps:

1. Create LiveSwitch LocalMedia with rear camera configuration
2. Start the media stream
3. Extract the native MediaStreamTrack (tries multiple methods for compatibility)
4. Check if torch capability is available
5. Apply torch constraints to toggle the flashlight

## Limitations

- Torch control only works on devices with a physical flashlight
- Requires HTTPS (secure connection)
- Camera must be active for torch to work
- Best support on Chrome for Android
- iOS Safari has limited support for torch API

## Project Structure

```
torch_exp/
├── src/
│   ├── components/
│   │   ├── LiveSwitchTorchControl.jsx    # Main torch control component
│   │   └── LiveSwitchTorchControl.css    # Component styles
│   ├── App.jsx                            # Main app component
│   ├── App.css                            # App styles
│   ├── main.jsx                           # Entry point
│   └── index.css                          # Global styles
├── index.html                             # HTML template with LiveSwitch SDK
├── vite.config.js                         # Vite configuration (HTTPS enabled)
└── package.json                           # Project dependencies
```

## Troubleshooting

### "LiveSwitch library is not loaded" error

- Make sure the LiveSwitch SDK script is included in `index.html`
- Check browser console for script loading errors

### "Torch is not supported on this device" error

- Ensure you're using a device with a rear camera and flashlight
- Try using Chrome for Android
- Make sure the rear camera is selected (facingMode: 'environment')

### "Cannot access native MediaStreamTrack" error

- This may be a LiveSwitch version compatibility issue
- Check the LiveSwitch documentation for your specific version
- Try the different access methods provided in the code

### HTTPS Certificate Warnings

- For local development, you can accept the self-signed certificate
- For production, use a valid SSL certificate

## References

- [LiveSwitch Documentation](https://developer.liveswitch.io/)
- [WebRTC MediaStreamTrack API](https://developer.mozilla.org/en-US/docs/Web/API/MediaStreamTrack)
- [Image Capture API - Torch](https://developer.mozilla.org/en-US/docs/Web/API/MediaStreamTrack/applyConstraints)

## License

ISC

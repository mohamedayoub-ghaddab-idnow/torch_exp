import React, { useState, useRef } from "react";
import "./LiveSwitchTorchControl.css";

function LiveSwitchTorchControl() {
  const [isTorchOn, setIsTorchOn] = useState(false);
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const localMediaRef = useRef(null);
  const videoTrackRef = useRef(null);

  const initializeLocalMedia = async () => {
    try {
      setInfo("Initializing camera...");

      // Check if LiveSwitch is available
      if (typeof fm === "undefined" || !fm.liveswitch) {
        throw new Error(
          "LiveSwitch library is not loaded. Please include the LiveSwitch SDK script in your HTML.",
        );
      }

      // Create LocalMedia with rear camera (environment facing)
      const videoConfig = {
        facingMode: "environment", // Use rear camera for torch access
      };

      const localMedia = new fm.liveswitch.LocalMedia(true, videoConfig);
      localMediaRef.current = localMedia;

      // Start capturing
      await localMedia.start();

      setInfo("Camera initialized successfully");
      return localMedia;
    } catch (err) {
      throw new Error(`Failed to initialize camera: ${err.message}`);
    }
  };

  const toggleTorch = async () => {
    try {
      setError(null);
      setInfo(null);

      if (!localMediaRef.current) {
        await initializeLocalMedia();
      }

      const localMedia = localMediaRef.current;

      // Get the video track from LiveSwitch LocalMedia
      const videoTrack = localMedia.getVideoTrack();

      if (!videoTrack) {
        throw new Error("No video track available");
      }

      // Get the underlying native MediaStreamTrack
      // Try multiple methods to access the native track
      let mediaStreamTrack = null;

      // Method 1: Direct method if available
      if (typeof videoTrack.getMediaStreamTrack === "function") {
        mediaStreamTrack = videoTrack.getMediaStreamTrack();
      }

      // Method 2: Try to get from LocalMedia
      if (
        !mediaStreamTrack &&
        typeof localMedia.getVideoMediaStreamTrack === "function"
      ) {
        mediaStreamTrack = localMedia.getVideoMediaStreamTrack();
      }

      // Method 3: Access from internal MediaStream
      if (!mediaStreamTrack) {
        const mediaStream =
          localMedia.getMediaStream?.() || localMedia._mediaStream;
        if (mediaStream) {
          const tracks = mediaStream.getVideoTracks();
          if (tracks && tracks.length > 0) {
            mediaStreamTrack = tracks[0];
          }
        }
      }

      if (!mediaStreamTrack) {
        throw new Error(
          "Cannot access native MediaStreamTrack. This might be a LiveSwitch version compatibility issue.",
        );
      }

      videoTrackRef.current = mediaStreamTrack;

      // Check torch capability
      const capabilities = mediaStreamTrack.getCapabilities();

      if (!capabilities.torch) {
        throw new Error(
          "Torch is not supported on this device. Make sure you are using the rear camera on a mobile device with a flashlight.",
        );
      }

      // Toggle torch
      const newTorchState = !isTorchOn;
      await mediaStreamTrack.applyConstraints({
        advanced: [{ torch: newTorchState }],
      });

      setIsTorchOn(newTorchState);
      setInfo(`Torch turned ${newTorchState ? "ON" : "OFF"}`);
    } catch (err) {
      setError(err.message);
      console.error("Torch error:", err);
    }
  };

  const stopCamera = () => {
    try {
      if (localMediaRef.current) {
        localMediaRef.current.stop();
        localMediaRef.current = null;
        videoTrackRef.current = null;
        setIsTorchOn(false);
        setInfo("Camera stopped");
      }
    } catch (err) {
      setError(`Failed to stop camera: ${err.message}`);
    }
  };

  return (
    <div className="torch-control">
      <div className="button-group">
        <button
          onClick={toggleTorch}
          className={isTorchOn ? "torch-on" : "torch-off"}
        >
          {isTorchOn ? "🔦 Turn Off Torch" : "💡 Turn On Torch"}
        </button>
        <button onClick={stopCamera} className="stop-button">
          Stop Camera
        </button>
      </div>

      {info && (
        <div className="info-message">
          <strong>ℹ️ Info:</strong> {info}
        </div>
      )}

      {error && (
        <div className="error-message">
          <strong>⚠️ Error:</strong> {error}
        </div>
      )}

      <div className="instructions">
        <h3>Instructions:</h3>
        <ul>
          <li>This feature requires HTTPS (secure connection)</li>
          <li>Works best on Chrome for Android with rear camera</li>
          <li>Make sure to include LiveSwitch SDK in your HTML</li>
          <li>Grant camera permissions when prompted</li>
        </ul>
      </div>

      <div className="technical-info">
        <h3>Technical Details:</h3>
        <p>
          This component uses LiveSwitch's LocalMedia to access the device
          camera, then retrieves the underlying MediaStreamTrack to apply torch
          constraints using the standard WebRTC API.
        </p>
      </div>
    </div>
  );
}

export default LiveSwitchTorchControl;

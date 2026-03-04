import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

export default function FaceExpression({handleGetSong}) {

    const videoRef = useRef(null);
    const intervalRef = useRef(null);
    const [expression, setExpression] = useState("");

    // Load face-api models
    const loadModels = async () => {
        const MODEL_URL = "/models";

        await Promise.all([
            faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
            faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
            faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
    };

    // Start webcam
    const startCamera = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
        }
    };

    // Detect face expression
    const detectExpression = async () => {
        if (!videoRef.current) return;

        const detections = await faceapi
            .detectSingleFace(videoRef.current)
            .withFaceLandmarks()
            .withFaceExpressions();

        if (detections) {
            const expressions = detections.expressions;

            const detected = Object.keys(expressions).reduce((a, b) =>
                expressions[a] > expressions[b] ? a : b
            );
            setExpression(detected);
            return detected
        }

    };

    useEffect(() => {
        const init = async () => {
            await loadModels();
            await startCamera();
        };

        init();

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    const handleDetectExpression = async ()=>{
        const express =await detectExpression()
        await handleGetSong(express)
    }

    return (
        <div style={{ textAlign: "center" }}>
            <video
                ref={videoRef}
                autoPlay
                muted
                width="320"
                height="240"
            />

            <h2>Expression: {expression}</h2>
            
            <button onClick={()=>handleDetectExpression()} className="bg-yellow-400">
                Detect
            </button>
        </div>
    );
}
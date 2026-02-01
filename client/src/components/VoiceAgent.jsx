import React, { useState, useEffect, useRef } from "react";
import voiceService from "../services/voiceService";
import apiService from "../services/apiService";
import ConversationManager from "../services/conversationManager";
import "./VoiceAgent.css";

const VoiceAgent = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [conversationHistory, setConversationHistory] = useState([]);
  const [error, setError] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [started, setStarted] = useState(false);

  const conversationManagerRef = useRef(new ConversationManager());
  const bottomRef = useRef(null);

  // ===============================
  // AUTO SCROLL
  // ===============================
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversationHistory, bookingConfirmed]);

  // ===============================
  // INIT VOICE
  // ===============================
  useEffect(() => {
    const support = voiceService.isSupported();

    if (!support.recognition || !support.synthesis) {
      setError("Please use Chrome or Edge browser.");
      return;
    }

    voiceService.setCallbacks({
      onResult: handleVoiceResult,
      onError: msg => setError(msg),
      onStart: () => setIsListening(true),
      onEnd: () => setIsListening(false)
    });

    return () => voiceService.cleanup();
  }, []);

  // ===============================
  // START CONVERSATION
  // ===============================
  const startConversation = async () => {
    conversationManagerRef.current.reset();
    setConversationHistory([]);
    setBookingConfirmed(false);
    setBookingDetails(null);
    setStarted(true);
    setError("");

    const greeting = conversationManagerRef.current.getGreeting();

    setConversationHistory([
      { sender: "agent", message: greeting }
    ]);

    setIsSpeaking(true);
    await voiceService.speak(greeting);
    setIsSpeaking(false);

    setTimeout(() => voiceService.startListening(), 700);
  };

  // ===============================
  // USER SPEECH RESULT
  // ===============================
  const handleVoiceResult = async (text) => {
    setTranscript(text);
    addToHistory("user", text);

    const response = conversationManagerRef.current.processInput(text);

    if (response?.needsWeather) {
      fetchWeather();
      return;
    }

    if (response?.confirmed) {
      submitBooking();
      return;
    }

    speak(response.message, response.shouldListen);
  };

  // ===============================
  // WEATHER FETCH
  // ===============================
  const fetchWeather = async () => {
    try {
      const data = conversationManagerRef.current.getBookingData();
      const date = new Date(data.bookingDate).toISOString().split("T")[0];

      const weatherRes = await apiService.getWeatherForDate(date);

      const response =
        conversationManagerRef.current.setWeather(weatherRes.data);

      speak(response.message, true);
    } catch {
      speak(
        "Weather information is unavailable. Would you prefer indoor or outdoor seating?",
        true
      );
    }
  };

  // ===============================
  // BOOKING SUBMIT
  // ===============================
  const submitBooking = async () => {
    try {
      const raw = conversationManagerRef.current.getBookingData();

      const payload = {
        ...raw,
        bookingDate: new Date(raw.bookingDate).toISOString()
      };

      const res = await apiService.createBooking(payload);

      setBookingConfirmed(true);
      setBookingDetails(res.data);

      speak(
        `Your booking is confirmed. Booking ID is ${res.data.bookingId}. Thank you for choosing us.`,
        false
      );
    } catch {
      speak("Booking failed. Please try again.", false);
    }
  };

  // ===============================
  // SPEAK HANDLER
  // ===============================
  const speak = async (message, listen) => {
    addToHistory("agent", message);

    setIsSpeaking(true);
    voiceService.stopListening();

    await voiceService.speak(message);

    setIsSpeaking(false);

    if (listen) {
      setTimeout(() => {
        if (!voiceService.isListening && !voiceService.isSpeaking) {
          voiceService.startListening();
        }
      }, 700);
    }
  };

  // ===============================
  // HELPERS
  // ===============================
  const addToHistory = (sender, message) => {
    setConversationHistory(prev => [...prev, { sender, message }]);
  };

  const resetConversation = () => {
    setStarted(false);
    conversationManagerRef.current.reset();
    setConversationHistory([]);
    setTranscript("");
    setBookingConfirmed(false);
    setBookingDetails(null);
    setError("");

    voiceService.stopListening();
    voiceService.stopSpeaking();
  };

  // ===============================
  // UI
  // ===============================
  return (
    <div className="voice-agent">
      <div className="header">
        <h1>🎙️ Restaurant Booking Voice Agent</h1>
        <p>Book your table using voice</p>
      </div>

      {error && <div className="error-message">⚠️ {error}</div>}

      <div className="controls">
        {!started ? (
          <button className="btn btn-primary" onClick={startConversation}>
            ▶ Start Booking
          </button>
        ) : (
          <>
            <button
              className="btn btn-success"
              onClick={() => voiceService.startListening()}
              disabled={isListening || isSpeaking}
            >
              🎤 Speak
            </button>

            <button
              className="btn btn-danger"
              onClick={() => voiceService.stopListening()}
              disabled={!isListening}
            >
              ⏹ Stop
            </button>

            <button
              className="btn btn-secondary"
              onClick={resetConversation}
            >
              🔄 Reset
            </button>
          </>
        )}
      </div>

      <div className="conversation-container">
        <h3>Conversation</h3>

        <div className="conversation-history">
          {conversationHistory.map((msg, i) => (
            <div key={i} className={`message ${msg.sender}`}>
              <strong>{msg.sender === "user" ? "You" : "Agent"}:</strong>{" "}
              {msg.message}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {bookingConfirmed && bookingDetails && (
        <div className="booking-confirmation">
          <h2>✅ Booking Confirmed</h2>
          <p><b>ID:</b> {bookingDetails.bookingId}</p>
          <p><b>Name:</b> {bookingDetails.customerName}</p>
          <p><b>Guests:</b> {bookingDetails.numberOfGuests}</p>
          <p><b>Date:</b> {new Date(bookingDetails.bookingDate).toLocaleDateString()}</p>
          <p><b>Time:</b> {bookingDetails.bookingTime}</p>
        </div>
      )}

      {transcript && (
        <div className="live-transcript">
          <strong>You said:</strong> {transcript}
        </div>
      )}
    </div>
  );
};

export default VoiceAgent;
